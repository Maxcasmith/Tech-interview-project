import { defineConfig, mergeConfig } from "vitest/config";
import baseConfig from '../../vitest.config.base.ts';
import path from 'path'

export default mergeConfig(baseConfig, defineConfig({
  test: {
    include: ['src/**/*.{test,spec}.ts'],
    coverage: {
      provider: 'v8',
      exclude: ['src/index.ts']
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@entities': path.resolve(__dirname, './src/Entities'),
      '@repositories': path.resolve(__dirname, './src/Repositories'),
      '@commands': path.resolve(__dirname, './src/Commands'),
      '@controllers': path.resolve(__dirname, './src/Controllers'),
      '@middleware': path.resolve(__dirname, './src/Middleware'),
    }
  }
}))
