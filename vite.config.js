import { defineConfig } from 'vite';

export default defineConfig({
  appType: 'mpa',
  build: {
    rollupOptions: {
      input: {
        home: 'index.html',
        histoire: 'histoire.html',
        carte: 'carte.html',
        voir: 'voir.html',
        commande: 'commande.html',
      },
    },
  },
});
