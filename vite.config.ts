import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: { main: 'index.html', workspacePreview: 'workspace-preview.html', appLayoutPreview: 'app-layout-preview.html' },
    },
  },
});
