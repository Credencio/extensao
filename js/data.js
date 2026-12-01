/* Camada de dados: carrega o feature service do ArcGIS Online (ou dados fictícios),
   liga as tabelas por globalid -> parentglobalid e oferece filtros e agregações. */
(function (global) {
  'use strict';

  const DS = {
    source: null,       // 'arcgis' | 'mock'
    layers: {},         // id -> { id, name, label, type, geometryType, parentId, fields, fieldMap, rows, index }
    rootId: 0,
    loadedAt: null,
    filters: {},        // { campoRaiz: [valores] , __from, __to }
    errors: []
  };

  /* ---------- ArcGIS REST ---------- */
  async function getJSON(url, params, token) {
    const p = new URLSearchParams(Object.assign({ f: 'json' }, params || {}));
    if (token) p.set('token', token);
    const res = await fetch(url + (url.includes('?') ? '&' : '?') + p.toString());
    if (!res.ok) throw new Error('HTTP ' + res.status + ' em ' + url);
    const j = await res.json();
    if (j.error) throw new Error((j.error.message || 'Erro ArcGIS') + ' (' + url + ')');
    return j;
  }

  async function queryAll(layerUrl, maxRec, isLayer, token) {
    const out = []; let offset = 0; const page = Math.min(maxRec || 1000, 2000);
    for (let guard = 0; guard < 500; guard++) {
      const j = await getJSON(layerUrl + '/query', {
        where: '1=1', outFields: '*', returnGeometry: isLayer ? 'true' : 'false', outSR: '4326',
        resultOffset: offset, resultRecordCount: page, orderByFields: 'objectid'
      }, token);
      const feats = j.features || [];
      out.push.apply(out, feats);
      if (!j.exceededTransferLimit && feats.length < page) break;
      if (!feats.length) break;
      offset += feats.length;
    }
    return out;
  }

  async function loadArcGIS(ds) {
    const url = ds.serviceUrl.replace(/\/+$/, '');
    const token = ds.token || '';
    const info = await getJSON(url, null, token);
    const list = (info.layers || []).map(l => Object.assign({}, l, { _kind: 'Feature Layer' }))
      .concat((info.tables || []).map(t => Object.assign({}, t, { _kind: 'Table' })));
    const defs = await Promise.all(list.map(l => getJSON(url + '/' + l.id, null, token)));
    const schema = defs.map((d, i) => {
      let parentId = null;
      (d.relationships || []).forEach(r => {
        if (/Destination/i.test(r.role) && /parentglobalid/i.test(r.keyField || '')) parentId = r.relatedTableId;
      });
      return { id: d.id, name: d.name, type: list[i]._kind, geometryType: d.geometryType, parentId, fields: d.fields || [], maxRecordCount: d.maxRecordCount };
    });
    const data = {};
    await Promise.all(schema.map(async l => {
      data[l.id] = await queryAll(url + '/' + l.id, l.maxRecordCount, l.type === 'Feature Layer', token);
    }));
    return { schema, data };
  }

  /* ---------- montagem ---------- */
  function build(schema, data, cfgLayers) {
    DS.layers = {};
    schema.forEach(l => {
      const cfg = (cfgLayers || {})[l.id] || {};
      const parentId = cfg.parentId != null && cfg.parentId !== '' ? +cfg.parentId : l.parentId;
      const fieldMap = {}; l.fields.forEach(fd => { fieldMap[fd.name] = fd; });
      const rows = (data[l.id] || []).map(ft => {
        const r = Object.assign({}, ft.attributes);
        if (ft.geometry && ft.geometry.x != null) r._geom = { x: ft.geometry.x, y: ft.geometry.y };
        r._layer = l.id;
        return r;
      });
      const gidField = (l.fields.find(fd => fd.type === 'esriFieldTypeGlobalID') || { name: 'globalid' }).name;
      const index = {}; rows.forEach(r => { index[U.normGuid(r[gidField])] = r; });
      DS.layers[l.id] = { id: l.id, name: l.name, label: cfg.label || l.name, type: l.type, geometryType: l.geometryType, parentId: parentId == null ? null : parentId, fields: l.fields, fieldMap, rows, index };
    });
    const roots = Object.values(DS.layers).filter(l => l.parentId == null);
    DS.rootId = roots.length ? (roots.find(l => l.type === 'Feature Layer') || roots[0]).id : 0;

    Object.values(DS.layers).forEach(l => {
      if (l.parentId == null) return;
      const parent = DS.layers[l.parentId]; if (!parent) return;
      const pgField = (Object.keys(l.fieldMap).find(k => k.toLowerCase() === 'parentglobalid')) || 'parentglobalid';
      l.rows.forEach(r => {
        const p = parent.index[U.normGuid(r[pgField])];
        if (p) { r._parent = p; (p._children = p._children || {}); (p._children[l.id] = p._children[l.id] || []).push(r); }
      });
    });
    Object.values(DS.layers).forEach(l => l.rows.forEach(r => {
      let x = r, guard = 0; while (x._parent && guard++ < 10) x = x._parent;
      r._root = x;
      if (!r._geom && x._geom) r._geomInherited = x._geom;
    }));
  }

  DS.load = async function (config) {
    const ds = config.dataSource || {};
    DS.errors = [];
    let schema, data, source = 'mock';
    if (ds.mode === 'arcgis' || ds.mode === 'auto') {
      try {
        const res = await loadArcGIS(ds);
        const total = res.data[res.schema.find(l => l.parentId == null)?.id ?? 0]?.length || 0;
        if (total > 0 || ds.mode === 'arcgis') { schema = res.schema; data = res.data; source = 'arcgis'; }
      } catch (e) {
        DS.errors.push(e.message);
        console.warn('[dados] Falha ao ler ArcGIS:', e);
        if (ds.mode === 'arcgis') { schema = []; data = {}; source = 'arcgis'; }
      }
    }
    if (!schema) {
      schema = MockData.SCHEMA;
      data = MockData.generate({ seed: ds.mockSeed || 42, count: ds.mockCount || 400 });
      source = 'mock';
    }
    build(schema, data, config.layers);
    DS.buildDerived();
    crossCache = new Map(); // mantém as selecções após actualizar os dados
    DS.source = source;
    DS.loadedAt = new Date();
    return DS;
  };

  /* ---------- acesso a campos (com campos do pai/raiz) ---------- */
  // chaves: "campo", "parent:campo", "root:campo"
  function resolve(row, key) {
    if (!key) return { row, field: key };
    const i = key.indexOf(':');
    if (i < 0) return { row, field: key };
    const pre = key.slice(0, i), field = key.slice(i + 1);
    if (pre === 'parent') return { row: row._parent, field };
    if (pre === 'root') return { row: row._root, field };
    return { row, field: key };
  }
  DS.val = function (row, key) {
    if (key && key.indexOf('+') > 0) { // soma de vários campos, ex.: "r2_h+r2_jh"
      let sum = 0, any = false;
      key.split('+').forEach(k => { const v = DS.val(row, k.trim()); if (v != null && v !== '' && !isNaN(v)) { sum += +v; any = true; } });
      return any ? sum : null;
    }
    const r = resolve(row, key); return r.row ? r.row[r.field] : undefined;
  };

  /* ---------- campos derivados: somas por sexo e por grupo de temas ---------- */
  const SEX = [['h', 'Homens (+35)'], ['m', 'Mulheres (+35)'], ['jh', 'Jovens homens (≤35)'], ['jm', 'Jovens mulheres (≤35)']];
  DS.derived = {};
  function buildDerived(l) {
    const names = new Set(l.fields.map(f => f.name));
    const prefixes = Array.from(new Set(l.fields.map(f => (f.name.match(/^(.+)_(h|m|jh|jm)$/) || [])[1]).filter(Boolean)))
      .filter(p => SEX.every(([k]) => names.has(p + '_' + k)));
    const out = [];
    const alias = (p) => p.toUpperCase();
    prefixes.forEach(p => {
      out.push({ key: p + '_h+' + p + '_jh', label: 'Masculino total (' + alias(p) + ')' });
      out.push({ key: p + '_m+' + p + '_jm', label: 'Feminino total (' + alias(p) + ')' });
      out.push({ key: p + '_jh+' + p + '_jm', label: 'Jovens total (' + alias(p) + ')' });
    });
    // famílias de prefixos (ex.: c1..c11 = todos os temas de formação)
    const fam = {};
    prefixes.forEach(p => { const m = p.match(/^([a-z]+)\d+$/i); if (m) (fam[m[1]] = fam[m[1]] || []).push(p); });
    Object.keys(fam).filter(f => fam[f].length > 1).forEach(f => {
      const ps = fam[f].sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
      const name = 'todos ' + f.toUpperCase() + ps[0].slice(f.length) + '–' + f.toUpperCase() + ps[ps.length - 1].slice(f.length);
      const sum = (suf) => ps.filter(p => names.has(p + '_' + suf)).map(p => p + '_' + suf).join('+');
      SEX.forEach(([k, lab]) => out.push({ key: sum(k), label: lab + ' — ' + name }));
      out.push({ key: ps.map(p => p + '_h+' + p + '_jh').join('+'), label: 'Masculino total — ' + name });
      out.push({ key: ps.map(p => p + '_m+' + p + '_jm').join('+'), label: 'Feminino total — ' + name });
      if (sum('tot')) out.push({ key: sum('tot'), label: 'Total — ' + name });
      if (sum('def')) out.push({ key: sum('def'), label: 'Pessoas com deficiência — ' + name });
    });
    DS.derived[l.id] = out;
  }
  DS.buildDerived = () => Object.values(DS.layers).forEach(buildDerived);

  DS.fieldDef = function (layerId, key) {
    const l = DS.layers[layerId]; if (!l || !key) return null;
    if (key.indexOf('+') > 0) return { name: key, alias: DS.fieldLabel(layerId, key), type: 'esriFieldTypeDouble' };
    const i = key.indexOf(':');
    if (i < 0) return l.fieldMap[key] || null;
    const pre = key.slice(0, i), f = key.slice(i + 1);
    const target = pre === 'parent' ? DS.layers[l.parentId] : DS.layers[DS.rootId];
    return target ? target.fieldMap[f] || null : null;
  };

  DS.fieldLabel = function (layerId, key) {
    if (key && key.indexOf('+') > 0) {
      const dv = (DS.derived[layerId] || []).find(x => x.key === key);
      return dv ? dv.label : key.split('+').map(k => DS.fieldLabel(layerId, k.trim())).join(' + ');
    }
    const d = DS.fieldDef(layerId, key); return d ? (d.alias || d.name) : (key || '');
  };

  DS.isDate = (layerId, key) => { const d = DS.fieldDef(layerId, key); return !!d && d.type === 'esriFieldTypeDate'; };

  DS.display = function (layerId, key, v) {
    if (v == null || v === '') return '';
    const d = DS.fieldDef(layerId, key);
    if (d && d.type === 'esriFieldTypeDate') return U.fmtDate(v);
    if (d && d.domain && d.domain.codedValues) {
      const parts = String(v).split(',');
      return parts.map(p => { const c = d.domain.codedValues.find(cv => String(cv.code) === p.trim()); return c ? c.name : p.replace(/_/g, ' '); }).join(', ');
    }
    if (typeof v === 'number') return U.fmtNumber(v);
    return String(v).replace(/_/g, ' ').replace(/,(?=\S)/g, ', ');
  };

  /* lista de campos disponíveis para uma camada (incluindo pai e raiz) */
  DS.fieldOptions = function (layerId, filterFn) {
    const l = DS.layers[layerId]; if (!l) return [];
    const ok = fd => !/^(objectid|globalid|parentglobalid|Shape__|Editor|EditDate)/i.test(fd.name) && (!filterFn || filterFn(fd));
    const out = l.fields.filter(ok).map(fd => ({ key: fd.name, label: fd.alias || fd.name, type: fd.type, group: l.label }));
    if (l.parentId != null && DS.layers[l.parentId]) {
      const p = DS.layers[l.parentId];
      p.fields.filter(ok).forEach(fd => out.push({ key: 'parent:' + fd.name, label: '↑ ' + (fd.alias || fd.name), type: fd.type, group: 'Pai: ' + p.label }));
      if (p.parentId != null && DS.layers[DS.rootId] && DS.rootId !== p.id) {
        const rt = DS.layers[DS.rootId];
        rt.fields.filter(ok).forEach(fd => out.push({ key: 'root:' + fd.name, label: '⇈ ' + (fd.alias || fd.name), type: fd.type, group: 'Raiz: ' + rt.label }));
      }
    }
    const dfd = { type: 'esriFieldTypeDouble' };
    if (!filterFn || filterFn(dfd)) (DS.derived[layerId] || []).forEach(d => out.push({ key: d.key, label: 'Σ ' + d.label, type: dfd.type, group: 'Somas por sexo / temas' }));
    return out;
  };

  DS.isNumericType = t => /Integer|Double|Single|SmallInteger|OID|BigInteger/.test(t || '');

  /* ---------- filtros ---------- */
  function passWhere(row, layerId, conds) {
    return (conds || []).every(c => {
      if (!c || !c.field) return true;
      const v = DS.val(row, c.field);
      const t = c.value;
      switch (c.op) {
        case '=': return String(v) === String(t);
        case '!=': return String(v) !== String(t);
        case '>': return +v > +t;
        case '>=': return +v >= +t;
        case '<': return +v < +t;
        case '<=': return +v <= +t;
        case 'contains': return v != null && String(v).toLowerCase().includes(String(t).toLowerCase());
        case 'empty': return v == null || v === '';
        case 'notempty': return v != null && v !== '';
        default: return true;
      }
    });
  }

  function passGlobal(row, layerId) {
    const root = row._root || row;
    const F = DS.filters;
    for (const k in F) {
      if (k.startsWith('__')) continue;
      const vals = F[k]; if (!vals || !vals.length) continue;
      if (!vals.includes(String(root[k]))) return false;
    }
    if (F.__dateField && (F.__from || F.__to)) {
      const d = root[F.__dateField];
      if (d == null) return false;
      if (F.__from && d < F.__from) return false;
      if (F.__to && d > F.__to + 864e5 - 1) return false;
    }
    return true;
  }

  DS.rows = function (layerId, where, ignoreGlobal, excludeCrossId) {
    const l = DS.layers[layerId]; if (!l) return [];
    const useCross = !ignoreGlobal && DS.cross.length;
    return l.rows.filter(r => (ignoreGlobal || passGlobal(r, layerId)) && passWhere(r, layerId, where) && (!useCross || passCross(r, layerId, excludeCrossId)));
  };

  DS.distinct = function (layerId, key) {
    const s = new Set(); (DS.layers[layerId]?.rows || []).forEach(r => { const v = DS.val(r, key); if (v != null && v !== '') s.add(String(v)); });
    return Array.from(s).sort((a, b) => a.localeCompare(b, 'pt'));
  };

  /* ---------- agregações ---------- */
  DS.aggregate = function (rows, agg, key) {
    if (agg === 'count' || !agg) return rows.length;
    if (agg === 'distinct') return new Set(rows.map(r => DS.val(r, key)).filter(v => v != null && v !== '')).size;
    const nums = rows.map(r => DS.val(r, key)).filter(v => v != null && v !== '' && !isNaN(v)).map(Number);
    if (!nums.length) return agg === 'sum' ? 0 : null;
    if (agg === 'sum') return nums.reduce((a, b) => a + b, 0);
    if (agg === 'avg') return nums.reduce((a, b) => a + b, 0) / nums.length;
    if (agg === 'min') return Math.min.apply(null, nums);
    if (agg === 'max') return Math.max.apply(null, nums);
    return rows.length;
  };

  /* chaves de agrupamento de um registo (datas por mês/ano/dia, escolhas múltiplas separadas) */
  DS.groupKeys = function (r, layerId, key, o, isDate) {
    let v = DS.val(r, key);
    if (v == null || v === '') return o.skipEmpty !== false ? [] : ['(vazio)'];
    if (isDate) { const d = new Date(v); return [o.dateBin === 'year' ? String(d.getFullYear()) : o.dateBin === 'day' ? d.toISOString().slice(0, 10) : U.monthKey(v)]; }
    if (o.splitMulti && typeof v === 'string' && v.includes(',')) return v.split(',').map(x => x.trim()).filter(Boolean);
    return [String(v)];
  };

  DS.group = function (rows, layerId, key, opts) {
    const o = opts || {};
    const m = new Map();
    const isDate = DS.isDate(layerId, key);
    rows.forEach(r => DS.groupKeys(r, layerId, key, o, isDate).forEach(k => { if (!m.has(k)) m.set(k, []); m.get(k).push(r); }));
    return { map: m, isDate };
  };

  /* ---------- filtragem cruzada (clicar num gráfico filtra os outros) ----------
     Cada selecção vale para a tabela onde foi feita e propaga-se pelas relações:
     um registo passa se o seu antepassado comum com a tabela da selecção (ex.: o diário)
     tiver pelo menos um registo seleccionado. */
  DS.cross = [];        // [{ id, layer, key, value, dateBin, splitMulti, label, valueLabel }]
  let crossCache = new Map();
  DS.setCross = function (sel) {
    DS.cross = DS.cross.filter(c => c.id !== sel.id);
    if (sel.value != null) DS.cross.push(sel);
    crossCache = new Map();
  };
  DS.removeCross = function (id) { DS.cross = id ? DS.cross.filter(c => c.id !== id) : []; crossCache = new Map(); };
  DS.invalidateCross = () => { crossCache = new Map(); };
  DS.crossFor = (id) => DS.cross.find(c => c.id === id) || null;

  function chain(layerId) { const out = []; let l = DS.layers[layerId], g = 0; while (l && g++ < 10) { out.push(l.id); l = l.parentId != null ? DS.layers[l.parentId] : null; } return out; }
  function lca(a, b) { const ca = chain(a), cb = new Set(chain(b)); return ca.find(x => cb.has(x)); }
  function marked(c) {
    if (crossCache.has(c)) return crossCache.get(c);
    const set = new Set();
    const isDate = DS.isDate(c.layer, c.key);
    (DS.layers[c.layer] ? DS.layers[c.layer].rows : []).forEach(r => {
      if (!passGlobal(r)) return;
      if (DS.groupKeys(r, c.layer, c.key, { dateBin: c.dateBin, splitMulti: c.splitMulti }, isDate).includes(String(c.value))) {
        let x = r, g = 0; while (x && g++ < 10) { set.add(x); x = x._parent; }
      }
    });
    crossCache.set(c, set);
    return set;
  }
  function passCross(row, layerId, excludeId) {
    for (const c of DS.cross) {
      if (c.id === excludeId) continue;
      const L = lca(layerId, c.layer);
      if (L == null) continue;
      let x = row, g = 0; while (x && x._layer !== L && g++ < 10) x = x._parent;
      if (!x || !marked(c).has(x)) return false;
    }
    return true;
  }

  DS.labelForGroup = function (layerId, key, k, isDate, dateBin) {
    if (isDate) return (!dateBin || dateBin === 'month') ? U.monthLabel(k) : k;
    return DS.display(layerId, key, k) || k;
  };

  global.DataStore = DS;
})(window);
