import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const PRODUCT_FOLDERS = ['agrivoltaic', 'rover', 'agrisense'] as const;
const IMAGE_EXT_RE = /\.(png|jpe?g|webp)$/i;
const VIRTUAL_ID = 'virtual:product-images';
const RESOLVED_VIRTUAL_ID = `\0${VIRTUAL_ID}`;

function productImagesPlugin(): Plugin {
  const productsRoot = fileURLToPath(new URL('../public/images/products', import.meta.url));

  const readManifest = () => {
    const result: Record<string, string[]> = {};
    for (const folder of PRODUCT_FOLDERS) {
      const folderPath = join(productsRoot, folder);
      if (!existsSync(folderPath)) {
        result[folder] = [];
        continue;
      }
      result[folder] = readdirSync(folderPath, { withFileTypes: true })
        .filter((entry) => entry.isFile() && IMAGE_EXT_RE.test(entry.name))
        .map((entry) => entry.name)
        .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base', numeric: true }))
        .map((name) => `/images/products/${folder}/${encodeURIComponent(name)}`);
    }
    return result;
  };

  return {
    name: 'agrirovr-product-images',
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_VIRTUAL_ID;
    },
    load(id) {
      if (id === RESOLVED_VIRTUAL_ID) {
        return `export default ${JSON.stringify(readManifest())};`;
      }
    },
    configureServer(server) {
      server.watcher.add(productsRoot);
      const reloadIfProductImage = (filePath: string) => {
        if (!filePath.startsWith(productsRoot)) return;
        const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_ID);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: 'full-reload' });
      };
      server.watcher.on('add', reloadIfProductImage);
      server.watcher.on('unlink', reloadIfProductImage);
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), productImagesPlugin()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('../src', import.meta.url)),
    },
  },
  css: {
    postcss: fileURLToPath(new URL('./postcss.config.js', import.meta.url)),
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
