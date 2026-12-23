import { defineConfig } from 'vite';

export default defineConfig({
  // Relative paths let a preview build run from any folder.
  base: process.env.VITE_PREVIEW === '1' ? './' : '/',
  appType: 'mpa',
  define: { __ON_VERCEL__: JSON.stringify(Boolean(process.env.VERCEL)) },
  ssr: { noExternal: ['gsap', '@gsap/react'] },
});
