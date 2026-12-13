# Barbearia Peixoto · Links

Link da bio do Instagram [@barbeariapeixoto1999](https://www.instagram.com/barbeariapeixoto1999/). Next.js + Tailwind, uma rota só (`/links`; a raiz redireciona para ela).

- Dados da barbearia (WhatsApp, agenda, horário, nota do Google): `lib/site.ts`
- Serviços e preços (da agenda AppBarber): `lib/servicos.ts`
- Página: `app/links/page.tsx`
- Vídeo do hero com a música (começa mudo, botão "Ativar som"): `components/hero-video.tsx`, arquivo em `public/video/peixoto-hero.mp4`

## Pendências

- Horário: o Google diz seg. a sex. 8h às 19h e sáb. 8h às 17h; a AppBarber mostra só terça. Confirmar e corrigir na AppBarber.
- Logo em alta resolução (hoje é a foto de perfil do Instagram, 150 px).
- Autorização de uso do reels (gravado por @lucasdealmeida.p) e do depoimento do Leonardo.

```bash
npm install
npm run dev   # http://localhost:3000/links
```
