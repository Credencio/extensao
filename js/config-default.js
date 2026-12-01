/* Cópia embutida do config.json (usada quando o site é aberto sem servidor). Actualizada automaticamente ao publicar. */
window.EMBEDDED_CONFIG = {
  "version": 1,
  "updatedAt": "2026-12-01T07:54:57.300Z",
  "site": {
    "title": "Diário do Extensionista",
    "subtitle": "Painel de monitoria das actividades de extensão agrária",
    "logo": "assets/emblema.png",
    "favicon": "assets/favicon.png",
    "primaryColor": "#1F5C45",
    "accentColor": "#E0A526",
    "background": "#F4F1EA",
    "footerText": "Direcção Nacional de Extensão Agrária · Dados recolhidos via Survey123 / ArcGIS Online",
    "showFilters": true,
    "showDataBadge": true,
    "reportLogo": "assets/emblema.png",
    "developedBy": {
      "show": true,
      "text": "Desenvolvido por:",
      "logo": "assets/logo-mrv.png",
      "link": "https://fnds.gov.mz/mrv/"
    }
  },
  "admin": {
    "passwordHash": "240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9"
  },
  "dataSource": {
    "mode": "auto",
    "serviceUrl": "https://services8.arcgis.com/Yb7xytb4Ff2eEN6Y/arcgis/rest/services/survey123_f82cdff7d97f4fec9cadca2276932eca_results/FeatureServer",
    "token": "",
    "refreshMinutes": 15,
    "mockSeed": 42,
    "mockCount": 400
  },
  "layers": {
    "0": {
      "label": "Diários"
    },
    "1": {
      "label": "Produtores (R1)"
    },
    "2": {
      "label": "PACE (R3)"
    },
    "3": {
      "label": "Produtores de semente (R4)"
    },
    "4": {
      "label": "CDR estabelecidos (B1)"
    },
    "5": {
      "label": "CDR acompanhados (B2)"
    },
    "6": {
      "label": "Reclamações (H2)"
    },
    "7": {
      "label": "Culturas do produtor (R1)"
    },
    "8": {
      "label": "Organizações de produtores (R2)"
    },
    "9": {
      "label": "Culturas de semente (R4)"
    }
  },
  "filters": {
    "dateField": "data_actividade",
    "fields": [
      {
        "field": "provincia",
        "label": "Província"
      },
      {
        "field": "distrito",
        "label": "Distrito"
      },
      {
        "field": "nome_extensionista",
        "label": "Extensionista"
      }
    ]
  },
  "github": {
    "owner": "Credencio",
    "repo": "extensao",
    "branch": "main",
    "path": "config.json"
  },
  "tabs": [
    {
      "id": "sobre",
      "title": "Sobre",
      "icon": "ℹ️",
      "visible": true,
      "widgets": [
        {
          "id": "w_ab1",
          "type": "text",
          "width": 7,
          "title": "Sobre esta plataforma",
          "html": "<p>O <b>Diário do Extensionista</b> é a ferramenta de registo diário das actividades dos extensionistas. Cada submissão pode incluir registos de produtores, organizações, CDR, reclamações e outros, que ficam ligados ao diário de origem.</p><p>Os dados são actualizados automaticamente a partir do ArcGIS Online.</p><ul><li>Fonte: Survey123 / ArcGIS Online</li><li>Actualização: automática</li></ul>"
        },
        {
          "id": "w_ab2",
          "type": "image",
          "width": 5,
          "title": "",
          "src": "assets/emblema.png",
          "caption": "República de Moçambique",
          "height": 220,
          "fit": "contain"
        }
      ]
    },
    {
      "id": "visao",
      "title": "Visão geral",
      "icon": "📊",
      "visible": true,
      "widgets": [
        {
          "id": "w_intro",
          "type": "text",
          "width": 12,
          "title": "",
          "html": "<h2>Bem-vindo ao painel do Diário do Extensionista</h2><p>Este painel apresenta, em tempo quase real, os resultados reportados pelos extensionistas através do formulário Survey123. Use os filtros acima para ver os dados por província, distrito, extensionista ou período.</p>",
          "style": "highlight"
        },
        {
          "id": "w_k1",
          "type": "kpi",
          "width": 3,
          "title": "Diários submetidos",
          "layer": 0,
          "agg": "count",
          "icon": "📝"
        },
        {
          "id": "w_k2",
          "type": "kpi",
          "width": 3,
          "title": "Produtores assistidos",
          "layer": 0,
          "agg": "sum",
          "field": "a2_tot",
          "icon": "👩🏾‍🌾"
        },
        {
          "id": "w_k3",
          "type": "kpi",
          "width": 3,
          "title": "Área acompanhada",
          "layer": 0,
          "agg": "sum",
          "field": "a4_area",
          "suffix": " ha",
          "decimals": 0,
          "icon": "🌱"
        },
        {
          "id": "w_k4",
          "type": "kpi",
          "width": 3,
          "title": "Extensionistas activos",
          "layer": 0,
          "agg": "distinct",
          "field": "nome_extensionista",
          "icon": "🧑🏾‍💼"
        },
        {
          "id": "w_c1",
          "type": "chart",
          "width": 8,
          "height": 300,
          "title": "Actividades reportadas por mês",
          "layer": 0,
          "chartType": "area",
          "groupBy": "data_actividade",
          "dateBin": "month",
          "sort": "label",
          "series": [
            {
              "label": "Diários",
              "agg": "count"
            },
            {
              "label": "Visitas de campo",
              "agg": "sum",
              "field": "a1_n"
            }
          ]
        },
        {
          "id": "w_c2",
          "type": "chart",
          "width": 4,
          "height": 300,
          "title": "Objectivo principal das visitas",
          "layer": 0,
          "chartType": "doughnut",
          "groupBy": "a1_objectivo",
          "sort": "value-desc",
          "series": [
            {
              "label": "Visitas",
              "agg": "count"
            }
          ]
        },
        {
          "id": "w_c3",
          "type": "chart",
          "width": 6,
          "height": 340,
          "title": "Produtores assistidos por província e grupo",
          "layer": 0,
          "chartType": "hstacked",
          "groupBy": "provincia",
          "sort": "value-desc",
          "series": [
            {
              "label": "Homens",
              "agg": "sum",
              "field": "a2_h",
              "color": "#1F4E79"
            },
            {
              "label": "Mulheres",
              "agg": "sum",
              "field": "a2_m",
              "color": "#B5446E"
            },
            {
              "label": "Jovens homens",
              "agg": "sum",
              "field": "a2_jh",
              "color": "#5B9BD5"
            },
            {
              "label": "Jovens mulheres",
              "agg": "sum",
              "field": "a2_jm",
              "color": "#E89BB8"
            }
          ]
        },
        {
          "id": "w_map",
          "type": "map",
          "width": 6,
          "height": 340,
          "title": "Localização das actividades",
          "layer": 0,
          "colorBy": "provincia",
          "popupFields": [
            "nome_extensionista",
            "data_actividade",
            "distrito",
            "a2_tot"
          ],
          "basemap": "gray"
        }
      ]
    },
    {
      "id": "produtores",
      "title": "Produtores",
      "icon": "🌾",
      "visible": true,
      "widgets": [
        {
          "id": "w_pt",
          "type": "text",
          "width": 12,
          "style": "plain",
          "html": "<h3>Produtores assistidos pelos extensionistas</h3><p>Desagregação por sexo e idade (jovens = 35 anos ou menos), a partir dos diários.</p>"
        },
        {
          "id": "w_pa0",
          "type": "kpi",
          "width": 2,
          "title": "Produtores assistidos",
          "layer": 0,
          "agg": "sum",
          "icon": "👥",
          "field": "a2_tot"
        },
        {
          "id": "w_pa_h",
          "type": "kpi",
          "width": 2,
          "title": "Homens (+35)",
          "layer": 0,
          "agg": "sum",
          "icon": "👨🏾",
          "field": "a2_h",
          "color": "#1F4E79"
        },
        {
          "id": "w_pa_m",
          "type": "kpi",
          "width": 2,
          "title": "Mulheres (+35)",
          "layer": 0,
          "agg": "sum",
          "icon": "👩🏾",
          "field": "a2_m",
          "color": "#B5446E"
        },
        {
          "id": "w_pa_jh",
          "type": "kpi",
          "width": 2,
          "title": "Jovens homens (≤35)",
          "layer": 0,
          "agg": "sum",
          "icon": "🧑🏾",
          "field": "a2_jh",
          "color": "#5B9BD5"
        },
        {
          "id": "w_pa_jm",
          "type": "kpi",
          "width": 2,
          "title": "Jovens mulheres (≤35)",
          "layer": 0,
          "agg": "sum",
          "icon": "👧🏾",
          "field": "a2_jm",
          "color": "#E89BB8"
        },
        {
          "id": "w_pa5",
          "type": "kpi",
          "width": 2,
          "title": "Pessoas com deficiência",
          "layer": 0,
          "agg": "sum",
          "icon": "♿",
          "field": "a2_def",
          "color": "#5C6B7A"
        },
        {
          "id": "w_pa6",
          "type": "chart",
          "width": 4,
          "height": 280,
          "title": "Produtores assistidos por sexo",
          "layer": 0,
          "chartType": "doughnut",
          "series": [
            {
              "label": "Masculino",
              "agg": "sum",
              "field": "a2_h+a2_jh",
              "color": "#2F6EA8"
            },
            {
              "label": "Feminino",
              "agg": "sum",
              "field": "a2_m+a2_jm",
              "color": "#C2507A"
            }
          ]
        },
        {
          "id": "w_pa7",
          "type": "chart",
          "width": 4,
          "height": 280,
          "title": "Produtores assistidos por sexo e idade",
          "layer": 0,
          "chartType": "bar",
          "series": [
            {
              "label": "Homens (+35)",
              "agg": "sum",
              "field": "a2_h",
              "color": "#1F4E79"
            },
            {
              "label": "Mulheres (+35)",
              "agg": "sum",
              "field": "a2_m",
              "color": "#B5446E"
            },
            {
              "label": "Jovens homens (≤35)",
              "agg": "sum",
              "field": "a2_jh",
              "color": "#5B9BD5"
            },
            {
              "label": "Jovens mulheres (≤35)",
              "agg": "sum",
              "field": "a2_jm",
              "color": "#E89BB8"
            }
          ]
        },
        {
          "id": "w_pa8",
          "type": "chart",
          "width": 4,
          "height": 280,
          "title": "Produtores assistidos por mês e sexo",
          "layer": 0,
          "chartType": "stacked",
          "series": [
            {
              "label": "Homens (+35)",
              "agg": "sum",
              "field": "a2_h",
              "color": "#1F4E79"
            },
            {
              "label": "Mulheres (+35)",
              "agg": "sum",
              "field": "a2_m",
              "color": "#B5446E"
            },
            {
              "label": "Jovens homens (≤35)",
              "agg": "sum",
              "field": "a2_jh",
              "color": "#5B9BD5"
            },
            {
              "label": "Jovens mulheres (≤35)",
              "agg": "sum",
              "field": "a2_jm",
              "color": "#E89BB8"
            }
          ],
          "groupBy": "data_actividade",
          "dateBin": "month",
          "sort": "label"
        },
        {
          "id": "w_pt2",
          "type": "text",
          "width": 12,
          "style": "plain",
          "html": "<h3>Produtores registados (R1) e agregados familiares</h3>"
        },
        {
          "id": "w_p1",
          "type": "kpi",
          "width": 3,
          "title": "Produtores registados",
          "layer": 1,
          "agg": "count",
          "icon": "🧾"
        },
        {
          "id": "w_p2",
          "type": "kpi",
          "width": 3,
          "title": "Membros dos agregados",
          "layer": 1,
          "agg": "sum",
          "field": "r1_agr_tot",
          "icon": "🏠"
        },
        {
          "id": "w_p3",
          "type": "kpi",
          "width": 3,
          "title": "Área total explorada",
          "layer": 1,
          "agg": "sum",
          "field": "r1_area_explorada",
          "suffix": " ha",
          "decimals": 1,
          "icon": "🗺️"
        },
        {
          "id": "w_p4",
          "type": "kpi",
          "width": 3,
          "title": "Com efectivo pecuário",
          "layer": 1,
          "agg": "count",
          "where": [
            {
              "field": "r1_pecuario",
              "op": "=",
              "value": "Sim"
            }
          ],
          "icon": "🐄"
        },
        {
          "id": "w_pg1",
          "type": "chart",
          "width": 4,
          "height": 300,
          "title": "Membros dos agregados por sexo e idade",
          "layer": 1,
          "chartType": "bar",
          "series": [
            {
              "label": "Homens (+35)",
              "agg": "sum",
              "field": "r1_agr_h",
              "color": "#1F4E79"
            },
            {
              "label": "Mulheres (+35)",
              "agg": "sum",
              "field": "r1_agr_m",
              "color": "#B5446E"
            },
            {
              "label": "Jovens homens (≤35)",
              "agg": "sum",
              "field": "r1_agr_jh",
              "color": "#5B9BD5"
            },
            {
              "label": "Jovens mulheres (≤35)",
              "agg": "sum",
              "field": "r1_agr_jm",
              "color": "#E89BB8"
            }
          ]
        },
        {
          "id": "w_pg2",
          "type": "chart",
          "width": 8,
          "height": 300,
          "title": "Membros dos agregados por província e sexo",
          "layer": 1,
          "chartType": "hstacked",
          "series": [
            {
              "label": "Homens (+35)",
              "agg": "sum",
              "field": "r1_agr_h",
              "color": "#1F4E79"
            },
            {
              "label": "Mulheres (+35)",
              "agg": "sum",
              "field": "r1_agr_m",
              "color": "#B5446E"
            },
            {
              "label": "Jovens homens (≤35)",
              "agg": "sum",
              "field": "r1_agr_jh",
              "color": "#5B9BD5"
            },
            {
              "label": "Jovens mulheres (≤35)",
              "agg": "sum",
              "field": "r1_agr_jm",
              "color": "#E89BB8"
            }
          ],
          "groupBy": "parent:provincia",
          "sort": "value-desc"
        },
        {
          "id": "w_p5",
          "type": "chart",
          "width": 7,
          "height": 320,
          "title": "Área por cultura (ha)",
          "subtitle": "Soma da área declarada por cultura nos registos de produtores",
          "layer": 7,
          "chartType": "hbar",
          "groupBy": "r1_cultura",
          "sort": "value-desc",
          "limit": 12,
          "series": [
            {
              "label": "Área (ha)",
              "agg": "sum",
              "field": "r1_cult_area"
            }
          ]
        },
        {
          "id": "w_p6",
          "type": "chart",
          "width": 5,
          "height": 320,
          "title": "Sistema de produção",
          "layer": 7,
          "chartType": "pie",
          "groupBy": "r1_cult_sistema",
          "series": [
            {
              "label": "Culturas",
              "agg": "count"
            }
          ]
        },
        {
          "id": "w_p7",
          "type": "chart",
          "width": 6,
          "height": 300,
          "title": "Produtores registados por província",
          "layer": 1,
          "chartType": "bar",
          "groupBy": "parent:provincia",
          "sort": "value-desc",
          "series": [
            {
              "label": "Produtores",
              "agg": "count"
            }
          ]
        },
        {
          "id": "w_p8",
          "type": "chart",
          "width": 6,
          "height": 300,
          "title": "Efectivo pecuário",
          "layer": 1,
          "chartType": "bar",
          "series": [
            {
              "label": "Bovinos",
              "agg": "sum",
              "field": "r1_bov_tot"
            },
            {
              "label": "Caprinos",
              "agg": "sum",
              "field": "r1_cap_tot"
            },
            {
              "label": "Ovinos",
              "agg": "sum",
              "field": "r1_ovi_tot"
            },
            {
              "label": "Suínos",
              "agg": "sum",
              "field": "r1_sui_tot"
            }
          ]
        },
        {
          "id": "w_p9",
          "type": "table",
          "width": 12,
          "title": "Lista de produtores",
          "layer": 1,
          "columns": [
            "r1_nuipa",
            "parent:provincia",
            "parent:distrito",
            "parent:nome_extensionista",
            "r1_agr_h",
            "r1_agr_m",
            "r1_agr_jh",
            "r1_agr_jm",
            "r1_agr_tot",
            "r1_area_explorada",
            "r1_culturas"
          ],
          "pageSize": 10
        }
      ]
    },
    {
      "id": "formacao",
      "title": "Formação e eventos",
      "icon": "🎓",
      "visible": true,
      "widgets": [
        {
          "id": "w_ft",
          "type": "kpi",
          "width": 2,
          "title": "Total de formados (todos os temas)",
          "layer": 0,
          "agg": "sum",
          "icon": "🎓",
          "field": "c1_tot+c2_tot+c3_tot+c4_tot+c5_tot+c6_tot+c7_tot+c8_tot+c9_tot+c10_tot+c11_tot"
        },
        {
          "id": "w_fs_h",
          "type": "kpi",
          "width": 2,
          "title": "Homens (+35)",
          "layer": 0,
          "agg": "sum",
          "icon": "👨🏾",
          "field": "c1_h+c2_h+c3_h+c4_h+c5_h+c6_h+c7_h+c8_h+c9_h+c10_h+c11_h",
          "color": "#1F4E79"
        },
        {
          "id": "w_fs_m",
          "type": "kpi",
          "width": 2,
          "title": "Mulheres (+35)",
          "layer": 0,
          "agg": "sum",
          "icon": "👩🏾",
          "field": "c1_m+c2_m+c3_m+c4_m+c5_m+c6_m+c7_m+c8_m+c9_m+c10_m+c11_m",
          "color": "#B5446E"
        },
        {
          "id": "w_fs_jh",
          "type": "kpi",
          "width": 2,
          "title": "Jovens homens (≤35)",
          "layer": 0,
          "agg": "sum",
          "icon": "🧑🏾",
          "field": "c1_jh+c2_jh+c3_jh+c4_jh+c5_jh+c6_jh+c7_jh+c8_jh+c9_jh+c10_jh+c11_jh",
          "color": "#5B9BD5"
        },
        {
          "id": "w_fs_jm",
          "type": "kpi",
          "width": 2,
          "title": "Jovens mulheres (≤35)",
          "layer": 0,
          "agg": "sum",
          "icon": "👧🏾",
          "field": "c1_jm+c2_jm+c3_jm+c4_jm+c5_jm+c6_jm+c7_jm+c8_jm+c9_jm+c10_jm+c11_jm",
          "color": "#E89BB8"
        },
        {
          "id": "w_fd",
          "type": "kpi",
          "width": 2,
          "title": "Pessoas com deficiência",
          "layer": 0,
          "agg": "sum",
          "icon": "♿",
          "field": "c1_def+c2_def+c3_def+c4_def+c5_def+c6_def+c7_def+c8_def+c9_def+c10_def+c11_def",
          "color": "#5C6B7A"
        },
        {
          "id": "w_fc",
          "type": "chart",
          "width": 8,
          "height": 440,
          "title": "Participantes por tema de formação e sexo",
          "layer": 0,
          "chartType": "hstacked",
          "series": [
            {
              "label": "Homens (+35)",
              "agg": "sum",
              "field": "{c}_h",
              "color": "#1F4E79"
            },
            {
              "label": "Mulheres (+35)",
              "agg": "sum",
              "field": "{c}_m",
              "color": "#B5446E"
            },
            {
              "label": "Jovens homens (≤35)",
              "agg": "sum",
              "field": "{c}_jh",
              "color": "#5B9BD5"
            },
            {
              "label": "Jovens mulheres (≤35)",
              "agg": "sum",
              "field": "{c}_jm",
              "color": "#E89BB8"
            }
          ],
          "categories": [
            {
              "label": "SAN / nutrição",
              "key": "c1"
            },
            {
              "label": "Salvaguardas sociais e ambientais",
              "key": "c2"
            },
            {
              "label": "Tema C3",
              "key": "c3"
            },
            {
              "label": "Agronegócio",
              "key": "c4"
            },
            {
              "label": "Género",
              "key": "c5"
            },
            {
              "label": "Pragas e doenças",
              "key": "c6"
            },
            {
              "label": "Compostagem",
              "key": "c7"
            },
            {
              "label": "Práticas agrícolas",
              "key": "c8"
            },
            {
              "label": "Tema C9",
              "key": "c9"
            },
            {
              "label": "Tema C10",
              "key": "c10"
            },
            {
              "label": "Tema C11",
              "key": "c11"
            }
          ],
          "categoryTitle": "Tema",
          "subtitle": "Cada barra soma os participantes de todas as sessões do tema"
        },
        {
          "id": "w_fm",
          "type": "chart",
          "width": 4,
          "height": 440,
          "title": "Formados por sexo",
          "layer": 0,
          "chartType": "doughnut",
          "series": [
            {
              "label": "Masculino",
              "agg": "sum",
              "field": "c1_h+c1_jh+c2_h+c2_jh+c3_h+c3_jh+c4_h+c4_jh+c5_h+c5_jh+c6_h+c6_jh+c7_h+c7_jh+c8_h+c8_jh+c9_h+c9_jh+c10_h+c10_jh+c11_h+c11_jh",
              "color": "#2F6EA8"
            },
            {
              "label": "Feminino",
              "agg": "sum",
              "field": "c1_m+c1_jm+c2_m+c2_jm+c3_m+c3_jm+c4_m+c4_jm+c5_m+c5_jm+c6_m+c6_jm+c7_m+c7_jm+c8_m+c8_jm+c9_m+c9_jm+c10_m+c10_jm+c11_m+c11_jm",
              "color": "#C2507A"
            }
          ],
          "subtitle": "Todos os temas"
        },
        {
          "id": "w_f3",
          "type": "kpi",
          "width": 3,
          "title": "Participantes em eventos",
          "layer": 0,
          "agg": "sum",
          "icon": "🎪",
          "field": "b3_tot"
        },
        {
          "id": "w_f3m",
          "type": "kpi",
          "width": 3,
          "title": "Mulheres em eventos",
          "layer": 0,
          "agg": "sum",
          "icon": "👩🏾",
          "field": "b3_m+b3_jm",
          "color": "#C2507A",
          "subtitle": "Mulheres + jovens mulheres"
        },
        {
          "id": "w_f3j",
          "type": "kpi",
          "width": 3,
          "title": "Jovens em eventos",
          "layer": 0,
          "agg": "sum",
          "icon": "🧑🏾",
          "field": "b3_jh+b3_jm",
          "color": "#5B9BD5",
          "subtitle": "Jovens homens + jovens mulheres"
        },
        {
          "id": "w_f4",
          "type": "kpi",
          "width": 3,
          "title": "CDR estabelecidos",
          "layer": 4,
          "agg": "count",
          "icon": "🧪"
        },
        {
          "id": "w_f5",
          "type": "chart",
          "width": 6,
          "height": 300,
          "title": "Participantes em eventos por tipo e sexo",
          "layer": 0,
          "chartType": "stacked",
          "series": [
            {
              "label": "Homens (+35)",
              "agg": "sum",
              "field": "b3_h",
              "color": "#1F4E79"
            },
            {
              "label": "Mulheres (+35)",
              "agg": "sum",
              "field": "b3_m",
              "color": "#B5446E"
            },
            {
              "label": "Jovens homens (≤35)",
              "agg": "sum",
              "field": "b3_jh",
              "color": "#5B9BD5"
            },
            {
              "label": "Jovens mulheres (≤35)",
              "agg": "sum",
              "field": "b3_jm",
              "color": "#E89BB8"
            }
          ],
          "groupBy": "b3_tipo",
          "sort": "value-desc"
        },
        {
          "id": "w_f6",
          "type": "chart",
          "width": 6,
          "height": 300,
          "title": "Rendimento médio: CDR vs prática habitual (kg/ha)",
          "layer": 0,
          "chartType": "bar",
          "groupBy": "b4_cultura",
          "series": [
            {
              "label": "CDR",
              "agg": "avg",
              "field": "b4_cdr"
            },
            {
              "label": "Prática habitual",
              "agg": "avg",
              "field": "b4_habitual"
            }
          ]
        },
        {
          "id": "w_f7",
          "type": "chart",
          "width": 5,
          "height": 300,
          "title": "Estágio dos CDR acompanhados",
          "layer": 5,
          "chartType": "doughnut",
          "groupBy": "b2_estagio",
          "series": [
            {
              "label": "CDR",
              "agg": "count"
            }
          ]
        },
        {
          "id": "w_f8",
          "type": "table",
          "width": 7,
          "title": "CDR estabelecidos",
          "layer": 4,
          "columns": [
            "b1_comunidade",
            "b1_anfitriao",
            "b1_cultura_tec",
            "b1_area",
            "b1_h",
            "b1_m",
            "b1_jh",
            "b1_jm",
            "b1_tot",
            "parent:provincia"
          ],
          "pageSize": 8
        }
      ]
    },
    {
      "id": "organizacoes",
      "title": "Organizações e mercado",
      "icon": "🤝",
      "visible": true,
      "widgets": [
        {
          "id": "w_o1",
          "type": "kpi",
          "width": 2,
          "title": "Organizações registadas",
          "layer": 8,
          "agg": "count",
          "icon": "🏛️"
        },
        {
          "id": "w_o2",
          "type": "kpi",
          "width": 2,
          "title": "Total de membros",
          "layer": 8,
          "agg": "sum",
          "icon": "👥",
          "field": "r2_tot"
        },
        {
          "id": "w_os_h",
          "type": "kpi",
          "width": 2,
          "title": "Homens (+35)",
          "layer": 8,
          "agg": "sum",
          "icon": "👨🏾",
          "field": "r2_h",
          "color": "#1F4E79"
        },
        {
          "id": "w_os_m",
          "type": "kpi",
          "width": 2,
          "title": "Mulheres (+35)",
          "layer": 8,
          "agg": "sum",
          "icon": "👩🏾",
          "field": "r2_m",
          "color": "#B5446E"
        },
        {
          "id": "w_os_jh",
          "type": "kpi",
          "width": 2,
          "title": "Jovens homens (≤35)",
          "layer": 8,
          "agg": "sum",
          "icon": "🧑🏾",
          "field": "r2_jh",
          "color": "#5B9BD5"
        },
        {
          "id": "w_os_jm",
          "type": "kpi",
          "width": 2,
          "title": "Jovens mulheres (≤35)",
          "layer": 8,
          "agg": "sum",
          "icon": "👧🏾",
          "field": "r2_jm",
          "color": "#E89BB8"
        },
        {
          "id": "w_om",
          "type": "chart",
          "width": 4,
          "height": 300,
          "title": "Membros por sexo",
          "layer": 8,
          "chartType": "doughnut",
          "series": [
            {
              "label": "Masculino",
              "agg": "sum",
              "field": "r2_h+r2_jh",
              "color": "#2F6EA8"
            },
            {
              "label": "Feminino",
              "agg": "sum",
              "field": "r2_m+r2_jm",
              "color": "#C2507A"
            }
          ]
        },
        {
          "id": "w_oi",
          "type": "chart",
          "width": 4,
          "height": 300,
          "title": "Membros por sexo e idade",
          "layer": 8,
          "chartType": "bar",
          "series": [
            {
              "label": "Homens (+35)",
              "agg": "sum",
              "field": "r2_h",
              "color": "#1F4E79"
            },
            {
              "label": "Mulheres (+35)",
              "agg": "sum",
              "field": "r2_m",
              "color": "#B5446E"
            },
            {
              "label": "Jovens homens (≤35)",
              "agg": "sum",
              "field": "r2_jh",
              "color": "#5B9BD5"
            },
            {
              "label": "Jovens mulheres (≤35)",
              "agg": "sum",
              "field": "r2_jm",
              "color": "#E89BB8"
            }
          ]
        },
        {
          "id": "w_o4",
          "type": "chart",
          "width": 4,
          "height": 300,
          "title": "Estado de funcionamento das organizações",
          "layer": 8,
          "chartType": "doughnut",
          "groupBy": "r2_estado",
          "series": [
            {
              "label": "Organizações",
              "agg": "count"
            }
          ]
        },
        {
          "id": "w_ot",
          "type": "chart",
          "width": 6,
          "height": 300,
          "title": "Membros por tipo de organização e sexo",
          "layer": 8,
          "chartType": "hstacked",
          "series": [
            {
              "label": "Homens (+35)",
              "agg": "sum",
              "field": "r2_h",
              "color": "#1F4E79"
            },
            {
              "label": "Mulheres (+35)",
              "agg": "sum",
              "field": "r2_m",
              "color": "#B5446E"
            },
            {
              "label": "Jovens homens (≤35)",
              "agg": "sum",
              "field": "r2_jh",
              "color": "#5B9BD5"
            },
            {
              "label": "Jovens mulheres (≤35)",
              "agg": "sum",
              "field": "r2_jm",
              "color": "#E89BB8"
            }
          ],
          "groupBy": "r2_tipo",
          "sort": "value-desc"
        },
        {
          "id": "w_op",
          "type": "chart",
          "width": 6,
          "height": 300,
          "title": "Membros por província e sexo",
          "layer": 8,
          "chartType": "hstacked",
          "series": [
            {
              "label": "Homens (+35)",
              "agg": "sum",
              "field": "r2_h",
              "color": "#1F4E79"
            },
            {
              "label": "Mulheres (+35)",
              "agg": "sum",
              "field": "r2_m",
              "color": "#B5446E"
            },
            {
              "label": "Jovens homens (≤35)",
              "agg": "sum",
              "field": "r2_jh",
              "color": "#5B9BD5"
            },
            {
              "label": "Jovens mulheres (≤35)",
              "agg": "sum",
              "field": "r2_jm",
              "color": "#E89BB8"
            }
          ],
          "groupBy": "parent:provincia",
          "sort": "value-desc"
        },
        {
          "id": "w_o3",
          "type": "kpi",
          "width": 4,
          "title": "Valor poupado em grupos (MZN)",
          "layer": 0,
          "agg": "sum",
          "field": "d6_valor",
          "icon": "💰"
        },
        {
          "id": "w_o5",
          "type": "chart",
          "width": 8,
          "height": 300,
          "title": "Produtores que comercializaram, por produto",
          "layer": 0,
          "chartType": "bar",
          "groupBy": "e1_produto",
          "sort": "value-desc",
          "series": [
            {
              "label": "Produtores",
              "agg": "sum",
              "field": "e1_tot"
            }
          ]
        },
        {
          "id": "w_o6",
          "type": "table",
          "width": 12,
          "title": "Organizações de produtores",
          "layer": 8,
          "columns": [
            "r2_nome",
            "r2_tipo",
            "r2_comunidade",
            "parent:provincia",
            "r2_h",
            "r2_m",
            "r2_jh",
            "r2_jm",
            "r2_tot",
            "r2_estado",
            "r2_estagio"
          ],
          "pageSize": 10
        }
      ]
    },
    {
      "id": "salvaguardas",
      "title": "Salvaguardas",
      "icon": "🛡️",
      "visible": true,
      "widgets": [
        {
          "id": "w_s1",
          "type": "kpi",
          "width": 4,
          "title": "Reclamações recebidas",
          "layer": 6,
          "agg": "count",
          "icon": "📣"
        },
        {
          "id": "w_s2",
          "type": "kpi",
          "width": 4,
          "title": "Tempo médio de resposta",
          "layer": 6,
          "agg": "avg",
          "field": "h2_dias",
          "suffix": " dias",
          "decimals": 1,
          "icon": "⏱️"
        },
        {
          "id": "w_s3",
          "type": "kpi",
          "width": 4,
          "title": "Surtos de pragas observados",
          "layer": 0,
          "agg": "count",
          "where": [
            {
              "field": "i1_surto",
              "op": "=",
              "value": "Sim"
            }
          ],
          "icon": "⚠️"
        },
        {
          "id": "w_s4",
          "type": "chart",
          "width": 5,
          "height": 300,
          "title": "Estado das reclamações",
          "layer": 6,
          "chartType": "pie",
          "groupBy": "h2_estado",
          "series": [
            {
              "label": "Reclamações",
              "agg": "count"
            }
          ]
        },
        {
          "id": "w_s5",
          "type": "chart",
          "width": 7,
          "height": 300,
          "title": "Pragas e doenças reportadas",
          "layer": 0,
          "chartType": "hbar",
          "groupBy": "i1_praga",
          "sort": "value-desc",
          "series": [
            {
              "label": "Ocorrências",
              "agg": "count"
            }
          ]
        },
        {
          "id": "w_s6",
          "type": "table",
          "width": 12,
          "title": "Reclamações",
          "layer": 6,
          "columns": [
            "h2_assunto",
            "h2_estado",
            "h2_dias",
            "parent:provincia",
            "parent:distrito",
            "parent:data_actividade"
          ],
          "pageSize": 10
        }
      ]
    }
  ]
};
