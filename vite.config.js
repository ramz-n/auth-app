import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import crypto from 'node:crypto';
import process from 'node:process';

function secureProductIdsPlugin(env) {
  const virtualModuleId = 'virtual:product-hashes';
  const resolvedVirtualModuleId = '\0' + virtualModuleId;

  return {
    name: 'secure-product-ids',
    resolveId(id) {
      if (id === virtualModuleId) {
        return resolvedVirtualModuleId;
      }
    },
    load(id) {
      if (id === resolvedVirtualModuleId) {
        const salt = env.HASH_SALT || 'default-salt';
        const rawIds = (env.VALID_PRODUCT_IDS || '')
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean);

        const hashes = rawIds.map((prodId) =>
          crypto
            .createHash('sha256')
            .update(`${salt}:${prodId}`)
            .digest('hex')
        );

        return `
          export const HASH_SALT = ${JSON.stringify(salt)};
          export const VALID_PRODUCT_HASHES = new Set(${JSON.stringify(hashes)});
        `;
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [
      react(),
      tailwindcss(),
      secureProductIdsPlugin(env),
    ],
  };
});
