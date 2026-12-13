# Site Vitrine — Portfólio de Ciência de Dados & IA (`tiago-kv.github.io`)

Site estático em **HTML5 + Tailwind CSS + JavaScript** pronto para publicação gratuita no **GitHub Pages** (`https://tiago-kv.github.io`), reunindo os **7 projetos concluídos** e **2 entregas planejadas (Fase 3)**.

## Estrutura

```text
tiago-kv.github.io/
├── assets/
│   ├── css/styles.css      # Estilos, tema escuro/claro e grade editorial
│   ├── img/                # Figuras reais otimizadas dos 7 projetos
│   └── js/
│       ├── projects.js     # Catálogo estruturado com métricas, stack e modais
│       └── app.js          # Filtros por trilha, tema e modal técnico
├── .gitignore
├── index.html
└── README.md
```

## Personalização rápida antes de publicar

1. **LinkedIn:** abra `index.html`, localize `https://www.linkedin.com` na seção Hero e cole a URL completa do seu perfil.
2. **Currículo (CV):** salve seu PDF como `assets/cv-tiago.pdf` para que o botão **Baixar CV (PDF)** funcione diretamente no site.

## Como publicar no GitHub Pages em 2 cliques

1. Crie um repositório público no GitHub chamado exatamente **`tiago-kv.github.io`**.
2. Envie esta pasta para o repositório:
   ```powershell
   cd C:\Users\conta\Downloads\Estudos\tiago-kv.github.io
   git remote add origin https://github.com/tiago-kv/tiago-kv.github.io.git
   git push -u origin main
   ```
3. No GitHub, acesse **Settings → Pages**:
   - Em **Source**, selecione **Deploy from a branch**.
   - Em **Branch**, escolha **`main`** e **`/ (root)`**, depois clique em **Save**.
4. Em cerca de 1 minuto o site estará no ar em **`https://tiago-kv.github.io`**.
