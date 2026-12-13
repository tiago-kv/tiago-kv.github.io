window.PORTFOLIO_PROJECTS = [
  {
    id: "busca-visual-moda",
    status: "completed",
    track: "ai-vision",
    area: "Varejo, Visão Multimodal & Recomendação",
    title: "Consultor de Estilo Visual & Motor de Looks",
    impact:
      "Motor multimodal de busca por foto e montagem automática de looks em 4 peças, resolvendo cold start sem histórico de cliques.",
    metricLabel: "Recall@1 (Foto Celular)",
    metricValue: "95,0% | 10.361 peças HD",
    image: "assets/img/moda_lookbook_4caixas.png",
    imageAlt: "Lookbook em 4 caixas gerado pelo Consultor de Estilo Visual",
    stack: ["Fashion-CLIP", "FAISS", "PyTorch", "Streamlit", "Web Scraping", "YCbCr"],
    repoUrl: "https://github.com/tiago-kv/busca-visual-moda-webscraping",
    demoUrl: "https://huggingface.co/spaces/LossAndFound/visual_style_consultant",
    demoLabel: "Abrir Demo ao Vivo (HF Spaces)",
    problem:
      "Catálogos de moda sofrem com cold start em peças recém-lançadas e buscas puramente textuais falham em capturar estilo, caimento e harmonia cromática a partir de fotos reais de usuários.",
    architecture:
      "Coleta ética de 5.017 peças de 18 marcas brasileiras (respeitando robots.txt) somada a 5.344 peças 900x1200 px, filtro de qualidade (resolução/Laplaciano), máscara YCbCr de pele e fundo de estúdio, busca composta Foto+Texto via Fashion-CLIP + FAISS, scorer siamês treinado no Polyvore Outfits (72 KB float16) e diversidade MMR em 4 caixas.",
    results: [
      "95,0% de Recall@1 e 98,5% de Recall@5 sob variações de foto de celular (vs 23,5% do histograma HSV).",
      "+10,4 p.p. em ROC-AUC (69,0% vs 58,6%) e +8,3 p.p. em Fill-in-the-Blank no Polyvore Outfits.",
      "+22,5 p.p. de ganho na detecção zero-shot de peças inferiores com recorte focado (65,0% para 87,5%).",
      "Média de 4,74 subcategorias distintas a cada 5 sugestões por caixa, com app publicado no Hugging Face Spaces."
    ]
  },
  {
    id: "assistente-rag-auditavel",
    status: "completed",
    track: "ai-vision",
    area: "LegalTech, GovTech & NLP / RAG",
    title: "Assistente RAG Auditável (Câmara dos Deputados)",
    impact:
      "Busca híbrida e geração fundamentada sobre proposições legislativas reais com citações obrigatórias e guardrail anti-alucinação.",
    metricLabel: "Hit@5 | Bloqueio Fora de Escopo",
    metricValue: "100,0% | 100,0%",
    image: "assets/img/rag_comparativo_retrievers.png",
    imageAlt: "Comparativo de retrievers: vetorial isolado vs híbrido RRF e reranker",
    stack: ["BM25Okapi", "FAISS", "Cross-Encoder", "MiniLM", "Streamlit", "pytest"],
    repoUrl: "https://github.com/tiago-kv/assistente-rag-auditavel",
    demoUrl: "",
    demoLabel: "Execução Local / Streamlit Cloud Ready",
    problem:
      "Consultas jurídicas misturam códigos exatos (PL, PLP, PEC, MPV) com perguntas conceituais, fazendo busca vetorial pura errar referências normativas e LLMs comuns alucinarem respostas sem fonte.",
    architecture:
      "Ingestão via API v2 da Câmara dos Deputados (220 proposições, 1.005 chunks com cabeçalho contextual), fusão Reciprocal Rank Fusion (BM25Okapi + FAISS MiniLM multilíngue), Cross-Encoder reranker em CPU, guardrail sigmoide calibrado (tau = 0,55) e modo dual (LLM via .env ou extrativo determinístico offline).",
    results: [
      "Busca Híbrida + Reranker elevou Hit@5 de 66,7% (vetorial isolado) para 100,0%, com MRR@5 = 0,9444 e NDCG@5 = 0,9587.",
      "Guardrail calibrado bloqueou 100,0% (15/15) das perguntas fora de escopo (incluindo lei estrangeira) com 0,0% de falsa recusa.",
      "Citation Precision de 100,0% e Groundedness de 85,5% a 86,2% usando apenas 336–368 tokens no Top-5."
    ]
  },
  {
    id: "credit-risk-evaluator",
    status: "completed",
    track: "finance-risk",
    area: "Risco de Crédito & Bancário",
    title: "Credit Risk Evaluator & Decision Engine",
    impact:
      "Estimação de PD calibrada, ratings A–D, explicabilidade SHAP por proponente e otimização do corte por custo financeiro.",
    metricLabel: "Recall Default (Corte 5:1)",
    metricValue: "83,1% | PR-AUC 0,8197",
    image: "assets/img/credito_custo_limiar.png",
    imageAlt: "Curva de custo financeiro esperado por operação e captura de default",
    stack: ["XGBoost", "CalibratedClassifierCV", "Optuna", "SHAP", "Scikit-Learn", "Streamlit"],
    repoUrl: "https://github.com/tiago-kv/Credit-Risk-Evaluator",
    demoUrl: "",
    demoLabel: "Execução Local (Streamlit + What-If)",
    problem:
      "Em crédito, acurácia global engana: aprovar um inadimplente gera perda do principal muito superior ao custo de oportunidade de recusar um bom pagador, e valores ausentes carregam sinal de risco.",
    architecture:
      "Split pré-engenharia sem data leakage, Pipeline encapsulando SimpleImputer(strategy='median', add_indicator=True), RobustScaler e OneHotEncoder dentro de cada fold, tuning com Optuna, calibração isotônica 5-fold, otimização de limiar financeiro (FN = 5x FP) e TreeSHAP em dashboard Streamlit com simulador What-If.",
    results: [
      "XGBoost Optuna alcançou PR-AUC 0,8197, ROC-AUC 0,9084, KS 0,6665 e Brier Score 0,0953 na validação cruzada.",
      "Otimização de limiar financeiro (0,16 vs 0,50) elevou o Recall de Default de 64,3% para 83,1% (642/773 calotes barrados) e reduziu o custo médio esperado em 22,4%.",
      "Inferência unitária e em lote auditada por 8 testes automatizados com fixture sintética."
    ]
  },
  {
    id: "selic-inadimplencia-pix",
    status: "completed",
    track: "finance-risk",
    area: "Macroeconomia, Crédito & Meios de Pagamento",
    title: "Selic, Inadimplência & Pix — Séries Temporais",
    impact:
      "Quantificação da defasagem monetária entre Selic e inadimplência (PF vs PJ) com previsão causal e automação mensal DataOps.",
    metricLabel: "MAPE Holdout 12m",
    metricValue: "2,24% (PF) | 2,13% (Pix)",
    image: "assets/img/selic_previsao_inadimplencia.png",
    imageAlt: "Previsão out-of-sample de 12 meses para inadimplência PF e PJ",
    stack: ["SARIMAX", "Prophet", "LightGBM", "Statsmodels", "APIs BCB/IBGE", "GitHub Actions"],
    repoUrl: "https://github.com/tiago-kv/selic-inadimplencia-pix-ts",
    demoUrl: "",
    demoLabel: "Pipeline DataOps Mensal Automatizado",
    problem:
      "Tesourarias e áreas de risco precisam saber quantos meses após um choque na Selic a inadimplência acelera e prever crédito e Pix em 12 meses sem vazamento futuro de variáveis macro.",
    architecture:
      "Ingestão automatizada via APIs do BCB (SGS + Olinda SPI Pix) e IBGE SIDRA, testes ADF/KPSS e CCF em 1ª diferença estacionária, expanding-window CV com exógenas defasadas em 12 meses (zero leakage) comparando Seasonal Naive, SARIMAX, Prophet e LightGBM recursivo, além de diagnóstico Ljung-Box/ARCH-LM/Shapiro.",
    results: [
      "Famílias (PF) aceleram inadimplência 8 meses após choque na Selic (r=+0,323, p=0,00002) — ~6 meses antes de empresas (PJ, lag 14m).",
      "SARIMAX obteve 2,24% MAPE em PF e 2,94% em PJ (-88% de erro vs Seasonal Naive); Prophet multiplicativo liderou no Pix (2,13% MAPE em valor).",
      "Workflow agendado no GitHub Actions atualiza mensalmente as séries oficiais."
    ]
  },
  {
    id: "detector-anomalias-ceap",
    status: "completed",
    track: "finance-risk",
    area: "Compliance, Antifraude & Auditoria Pública",
    title: "Detector de Anomalias na Cota Parlamentar (CEAP)",
    impact:
      "Ensemble não supervisionado, SHAP e grafos bipartidos sobre 442 mil notas fiscais públicas para priorização de auditoria.",
    metricLabel: "Lift Valor de Risco (Top 2%)",
    metricValue: "23,8x | −83,8% de ruído",
    image: "assets/img/ceap_grafo_auditoria.png",
    imageAlt: "Rede bipartida Parlamentar-Fornecedor e concentração financeira na CEAP",
    stack: ["Isolation Forest", "LOF (L1)", "Robust MAD", "SHAP", "NetworkX", "DuckDB"],
    repoUrl: "https://github.com/tiago-kv/detector-anomalias-cota-parlamentar",
    demoUrl: "",
    demoLabel: "Relatório Auditável & Grafos",
    problem:
      "Auditar manualmente centenas de milhares de reembolsos públicos sem rótulos prévios de fraude exige concentrar esforço nas notas de maior risco e reduzir falsos alertas.",
    architecture:
      "Separação auditável de 19.897 estornos (restando 422.126 desembolsos positivos somando R$ 514,36 mi), engenharia de features em DuckDB, ensemble por cauda superior -log(1-p) unindo Isolation Forest + LOF estratificado por subcota (L1) + Robust MAD, validação OOT 2024->2025, SHAP e rede bipartida NetworkX (628 parlamentares x 32.363 fornecedores).",
    results: [
      "Auditando apenas 2% das notas (-98% de esforço), o Ensemble captura 47,7% do volume financeiro de alto risco (Lift 23,8x).",
      "Consenso IF ∩ LOF corta a fila de alertas em -83,8% (21.107 para 3.410 notas) elevando a precisão de alto risco de 19,8% para 31,1%.",
      "Grafo revelou 556 CNPJs exclusivos de alto valor (>= R$ 100 mil) somando R$ 107,81 milhões (20,96% de toda a CEAP)."
    ]
  },
  {
    id: "prf-gravidade-acidentes",
    status: "completed",
    track: "public-health",
    area: "Logística, Seguros & Segurança Viária",
    title: "Previsão de Gravidade de Acidentes PRF + Geo",
    impact:
      "Mapeamento de corredores críticos de 10 km e previsão calibrada de sinistros graves/fatais sem data leakage em validação futura.",
    metricLabel: "ECE Calibrado | OOT 2025",
    metricValue: "0,0066 (-96,3%) | Recall 75,4%",
    image: "assets/img/prf_mapa_geoespacial.png",
    imageAlt: "Mapa nacional de corredores críticos e severidade por tipo de acidente PRF",
    stack: ["XGBoost", "LightGBM", "Calibração Isotônica", "SHAP", "DuckDB", "Folium"],
    repoUrl: "https://github.com/tiago-kv/prf-gravidade-acidentes-ml",
    demoUrl: "",
    demoLabel: "Mapa Folium + Modelo no HF Hub",
    problem:
      "Logística, seguradoras e fiscalização rodoviária precisam estimar risco real de sinistros graves antes da perícia final (sem vazamento de contagem de vítimas ou causa pós-evento) e priorizar trechos críticos.",
    architecture:
      "Coleta dinâmica de 213.497 ocorrências PRF (2023–2025), camada Silver Parquet ZSTD (-90,2% em disco) via DuckDB, bloqueio programático de variáveis pós-sinistro, split out-of-time (teste completo em 2025, N = 72.529), comparação Linear/XGBoost/LightGBM/RUS, calibração isotônica, SHAP e artefato hospedado no Hugging Face Hub.",
    results: [
      "Top 10 BRs somam 56,2% dos acidentes graves, com destaque para trechos críticos de 10 km mapeados em Folium.",
      "Calibração isotônica derrubou o erro ECE de 0,1782 para 0,0066 (-96,3%) no ano futuro 2025 (ROC-AUC 0,7118, PR-AUC 0,5157).",
      "Ajuste de limiar (0,260 -> 0,230) elevou Recall para 75,4%, detectando +1.974 acidentes graves (-28,1% em falsos negativos)."
    ]
  },
  {
    id: "srag-analise-hospitalar",
    status: "completed",
    track: "public-health",
    area: "Saúde Pública, SQL Analítico & Estatística",
    title: "Sazonalidade Hospitalar e Leitos de UTI (SRAG)",
    impact:
      "Consultas SQL OLAP sobre 547 mil notificações do SUS com auditoria de viés de ausência e dimensionamento de leitos de UTI.",
    metricLabel: "Choque Sazonal UTI",
    metricValue: "+65,4% (+1.154 leitos ativos)",
    image: "assets/img/srag_leitos_uti.png",
    imageAlt: "Decomposição do choque sazonal de leitos-dia de UTI no Brasil",
    stack: ["SQL (.sql)", "DuckDB OLAP", "Parquet ZSTD", "SciPy", "Statsmodels", "pytest"],
    repoUrl: "https://github.com/tiago-kv/srag-analise-hospitalar-sql",
    demoUrl: "",
    demoLabel: "Pipeline SQL + Testes Sintéticos",
    problem:
      "Redes hospitalares sofrem gargalos sazonais em UTI e bases públicas (SIVEP-Gripe) contêm 39,1% de registros sem ambas as datas de UTI, exigindo auditar se a ausência distorce a permanência média.",
    architecture:
      "9 consultas SQL dedicadas em sql/ (CTEs, WINDOW FUNCTIONS, LAG, DENSE_RANK, PERCENTILE_CONT) executadas pelo DuckDB sobre Parquets do OpenDATASUS (2023–2024), testes não paramétricos (Kruskal-Wallis, Mann-Whitney + Holm, Qui-quadrado), bootstrap 2.000x e análise de sensibilidade estadual.",
    results: [
      "Demanda diária de leitos-dia de UTI sobe +65,4% no Outono (+1.154 leitos ativos a 85% de ocupação), sendo 92,1% explicado pelo volume de entradas.",
      "Auditoria provou censura administrativa homogênea entre curados (63,9%) e óbitos (66,0%), sem correlação com completude estadual (Spearman rho=+0,097, p=0,630).",
      "COVID-19 (33,2%) apresentou letalidade na UTI 6,6x maior que outros vírus respiratórios pediátricos (5,0%)."
    ]
  },
  {
    id: "visao-gradcam-api",
    status: "upcoming",
    track: "ai-vision",
    area: "Visão Computacional & Serving em Produção",
    title: "Classificador Visual com Grad-CAM + API FastAPI/Docker",
    impact:
      "Pipeline de visão computacional explicável em PyTorch com mapas de calor Grad-CAM servidos via API REST containerizada.",
    metricLabel: "Status da Entrega",
    metricValue: "Próxima Entrega — Fase 3",
    image: "",
    imageAlt: "Arquitetura planejada PyTorch + Grad-CAM + FastAPI + Docker",
    stack: ["PyTorch", "Grad-CAM", "FastAPI", "Docker", "Pytest", "ONNX / CPU"],
    repoUrl: "https://github.com/tiago-kv",
    demoUrl: "",
    demoLabel: "Em Construção — Fase 3",
    problem:
      "Modelos de classificação por imagem em ambientes críticos precisam justificar visualmente em qual região da foto basearam a predição e rodar desacoplados em containers leves.",
    architecture:
      "Fine-tuning em PyTorch com geração automática de overlay Grad-CAM, validação em conjunto holdout, exportação leve e API REST FastAPI empacotada em Docker com healthcheck e testes de contrato.",
    results: [
      "Arquitetura desenhada para latência baixa em CPU e explicabilidade visual por requisição.",
      "Documentação OpenAPI automática (/docs) e imagem Docker reproduzível."
    ]
  },
  {
    id: "agro-clima-cloud",
    status: "upcoming",
    track: "public-health",
    area: "Agro, Clima & Engenharia Cloud",
    title: "Monitor Climático-Agrícola & Pipeline Cloud",
    impact:
      "Ingestão automatizada de séries climáticas e produtividade agrícola com persistência relacional em PostgreSQL/Supabase.",
    metricLabel: "Status da Entrega",
    metricValue: "Próxima Entrega — Fase 3",
    image: "",
    imageAlt: "Arquitetura planejada de pipeline Cloud PostgreSQL/Supabase",
    stack: ["PostgreSQL", "Supabase", "Python ETL", "SQL", "Análise Espacial", "GitHub Actions"],
    repoUrl: "https://github.com/tiago-kv",
    demoUrl: "",
    demoLabel: "Em Construção — Fase 3",
    problem:
      "Cruzar anomalias climáticas (precipitação/temperatura) com risco de quebra de safra exige histórico estruturado em banco relacional na nuvem com atualização incremental.",
    architecture:
      "Pipeline ETL idempotente conectando APIs meteorológicas abertas e dados agrícolas municipais, modelagem relacional em PostgreSQL/Supabase e camada analítica SQL para alertas regionais.",
    results: [
      "Foco em engenharia de dados cloud, particionamento temporal e modelagem SQL escalável.",
      "Pronto para consumo por painéis executivos e APIs de risco agrícola."
    ]
  }
];
