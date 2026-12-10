# Portfólio v2 · Igor Viana Tomaz

Portfólio pessoal feito com **Next.js 16**, **TypeScript**, **Tailwind CSS 4** e **Motion**.

## Destaques

- **Três carrosséis**: apps feitos com IA (com botões *Abrir app* e *Ver código*), projetos manuais (levam ao GitHub) e certificados (filtro Graduação/Cursos e total de horas).
- **Tempo de desenvolvimento automático**: cada projeto mostra a duração, o nº de commits e o período, calculados do primeiro ao último commit pela API do GitHub (cache de 1 dia).
- **IgorBot**: assistente com a API do Claude que responde sobre mim usando só os dados do site. Quando não sabe, manda para o Instagram.
- **Tema claro/escuro** (começa no do sistema) e **PT-BR / EN / ES** (PT-BR por padrão), salvos no navegador.
- **Gamificação leve**: o botão *Invocar raio* faz raios cartoon caírem na tela; dá para arrastá-los (dois cliques fazem um sumir). Há 7 conquistas e níveis.
- **Perfil de teste**: "Abrir app" leva direto ao perfil de teste de cada app (`demoQuery` em `src/data/projects.ts`; padrão `?mode=portfolio`). Repositórios privados mostram "Código privado" e usam o tempo de desenvolvimento salvo em `privateStats`.

## Rodando localmente

```bash
npm install
cp .env.example .env.local   # preencha ANTHROPIC_API_KEY para ativar o chat
npm run dev
```

## Deploy na Vercel

1. Importe o repositório na Vercel (framework detectado automaticamente).
2. Em *Settings → Environment Variables*, adicione `ANTHROPIC_API_KEY` (e, se quiser, `GITHUB_TOKEN`).
3. Recomendado: em *Firewall*, crie uma regra de rate limit para `/api/chat` (ex.: 10 req/min por IP).

## Segurança

- Chave da API só no servidor; nada sensível vai para o navegador.
- `/api/chat` aceita só POST JSON da própria origem, valida o histórico (até 12 mensagens, 500 caracteres por pergunta), limita requisições por IP e não devolve detalhes de erro.
- O system prompt é fixo e instrui o modelo a ignorar tentativas de mudar as regras.
- Cabeçalhos: CSP, HSTS, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP.
- Respostas do chat são renderizadas como texto puro (sem HTML).

## Editando o conteúdo

- Projetos: `src/data/projects.ts` (`aiProjects` e `manualProjects`)
- Certificados: `src/data/certificates.ts` (imagens em `public/img/certificates/<id>.png`)
- Perfil, redes e tecnologias: `src/data/profile.ts`
- Textos e traduções: `src/i18n/dictionaries.ts`
- O que o IgorBot sabe: `src/lib/knowledge.ts` (gerado a partir dos arquivos acima)
