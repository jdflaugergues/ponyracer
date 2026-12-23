import { fileURLToPath, URL } from 'node:url';
import vue from '@vitejs/plugin-vue';
import { playwright } from '@vitest/browser-playwright';
import { configDefaults, defineConfig, mergeConfig } from 'vitest/config';
import viteConfig from './vite.config.ts';

const vueRuntime = fileURLToPath(new URL('./node_modules/vue/dist/vue.esm-bundler.js', import.meta.url));

export default mergeConfig(
  {
    ...viteConfig,
    // Only keep the necessary plugins
    plugins: [vue()]
  },
  defineConfig({
    resolve: {
      alias: {
        // Inline templates used in tests require the runtime compiler
        vue: vueRuntime
      }
    },
    optimizeDeps: {
      // Keep the browser compiler builds unbundled and avoid reloading tests during dependency optimization
      exclude: ['@vue/compiler-core', '@vue/compiler-dom']
    },
    test: {
      testTimeout: 2000,
      hookTimeout: 2000,
      browser: {
        enabled: true,
        headless: true,
        provider: playwright(),
        instances: [{ browser: 'chromium' }],
        screenshotFailures: false
      },
      expect: {
        poll: {
          interval: 5
        }
      },
      exclude: [...configDefaults.exclude!, 'e2e/**', 'src/__tests__/router-mock.ts', 'src/__tests__/pinia.ts'],
      clearMocks: true,
      reporters: ['default', 'json'],
      outputFile: 'results/vitest-results.json',
      sequence: {
        shuffle: true
      },
      setupFiles: ['src/__tests__/setup-test.ts'],
      coverage: {
        provider: 'istanbul',
        include: ['src/**/*.ts', 'src/**/*.vue'],
        exclude: [...configDefaults.coverage.exclude!, 'src/main.ts', 'src/router.ts', 'src/i18n.ts', 'src/models', 'playwright.config.ts'],
        reporter: ['json-summary', 'text', 'html'],
        reportOnFailure: true
      }
    }
  })
);
