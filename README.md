# ⚡ Karavolt

App de karaokê para celular e navegador, com letras sincronizadas, duelo entre amigos e nota por voz.

## Recursos
- Busca de músicas e letras sincronizadas (LRCLIB)
- Vídeos do YouTube com mini player
- Modo Dueto com linhas alternadas
- Sala online com código de 4 números (Supabase Realtime)
- Fila de músicas e lista de quem está na sala
- Duelo com nota por reconhecimento de voz e ranking
- Painel Admin com banimento de usuários

## Estrutura
- `index.html`: o app (versão atual, v27)
- `api/yt.js`: busca de vídeos pelo servidor (chave em `YT_KEY` no Vercel)
- `versoes/`: histórico das versões anteriores

## Publicação
Hospedado na Vercel com `vercel --prod`.
