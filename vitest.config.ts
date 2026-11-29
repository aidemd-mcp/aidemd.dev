import { defineConfig } from 'vitest/config';
import path from 'node:path';

export default defineConfig({
  esbuild: { jsx: 'automatic' },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  test: {
    environment: 'node',
    include: [
      'src/service/**/*.test.ts',
      'src/lib/**/*.test.ts',
      'src/app/**/*.test.ts',
      'src/data/**/*.test.ts',
      'scripts/**/*.test.ts',
      'src/components/**/*.test.ts',
    ],
  },
});
