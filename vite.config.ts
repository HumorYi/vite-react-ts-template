/**
 * 注意：
 *  1、增删改配置时，一定要一个一个来
 *    先验证开发及生产环境是否都成功，再验证下一个
 *    不要一下处理一堆，出问题都不一定知道从何排查起
 */
import path from 'path'
import {
  type ConfigEnv,
  type PluginOption,
  type UserConfig,
  defineConfig,
  loadEnv
} from 'vite'

/* 插件 S */

/* 通用环境 S */
import react from '@vitejs/plugin-react'
import autoprefixer from 'autoprefixer'
import UnoCSS from 'unocss/vite'
import AutoImport from 'unplugin-auto-import/vite'
import svgr from 'vite-plugin-svgr'
/* 通用环境 E */

/* 开发环境 S */
import ViteRestart from 'vite-plugin-restart'
import stylelint from 'vite-plugin-stylelint'

/* 开发环境 E */

/* 生产环境 S */
import { analyzer } from 'vite-bundle-analyzer'
import compression from 'vite-plugin-compression'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'
/* 生产环境 E */

/* PC 端 S */
/* PC 端 E */

/* 插件 E */

import { dependencies, devDependencies, name, version } from './package.json'

const __APP_INFO__ = {
  pkg: { dependencies, devDependencies, name, version },
  buildTimestamp: Date.now()
}

const assetsDir = 'assets'

// https://vite.dev/config/
export default defineConfig(({ mode }: ConfigEnv): UserConfig => {
  const env = loadEnv(mode, process.cwd())

  const isDev = mode === 'development'
  const isAnalyze = mode === 'analyze'
  const isProd = mode === 'production' || isAnalyze

  const envMeta: Record<string, string> = {}

  Object.entries(env).forEach(([key, value]) => {
    // 只处理 VITE_ 开头的环境变量（Vite 仅暴露这类变量）
    if (key.startsWith('VITE_')) {
      envMeta[`import.meta.env.${key}`] = JSON.stringify(value)
    }
  })

  const plugins: PluginOption[] = [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']]
      }
    }),
    AutoImport({
      imports: ['react', 'react-router'], // 暂定只自动导入 vue，避免导入其它的导致混乱
      dts: 'src/dts/auto-imports.d.ts',
      dirs: ['src/components/**'],
      resolvers: []
    }),
    UnoCSS({ hmrTopLevelAwait: false }),
    svgr({
      svgrOptions: {
        // 开启 icon 模式：自动设置 width/height 为 1em，方便适配字体大小
        icon: true,
        // 默认尺寸（icon 模式下生效）
        dimensions: false,
        // 添加 SVG title（提升可访问性）
        titleProp: true,
        // 替换 SVG 的属性（如移除默认 fill）
        replaceAttrValues: { '#41D1FF': 'currentColor' },
        plugins: ['@svgr/plugin-svgo', '@svgr/plugin-jsx'],
        svgoConfig: { floatPrecision: 2 }
      },
      include: 'src/assets/icons/**/*.svg'
    })
  ]

  const devPlugins: PluginOption[] = [
    ViteRestart({
      restart: [
        'vite.config.[jt]s',
        'uno.config.[jt]s',
        'uno/**/*.ts',
        '.env*'
      ]
    }),
    stylelint({
      cache: false, // 关闭缓存（开发时实时更新）
      fix: false, // 关闭自动修复（建议手动修复）
      include: ['src/**/*.{css,scss,sass}'], // 只校验样式文件
      exclude: ['node_modules/**']
    })
  ]

  const prodPlugins: PluginOption[] = [
    ViteImageOptimizer({
      png: { quality: 60 },
      jpg: { quality: 70 },
      jpeg: { quality: 70 },
      webp: { quality: 70, lossless: false },
      avif: { quality: 70 },
      exclude: ['**/logo.svg']
    }),
    compression({ algorithm: 'gzip', ext: '.gz', threshold: 10240 }),
    compression({ algorithm: 'brotliCompress', ext: '.br', threshold: 10240 })
  ]

  if (isDev) plugins.push(...devPlugins)
  else if (isProd) plugins.push(...prodPlugins)

  if (isAnalyze) plugins.push(analyzer())

  return {
    base: './',
    resolve: {
      extensions: ['.mjs', '.js', '.jsx', '.ts', '.tsx', '.json', '.vue'],
      alias: { '@': path.resolve(__dirname, 'src') }
    },
    plugins,
    server: {
      host: '0.0.0.0',
      port: 8080,
      proxy: {
        [env.VITE_APP_API_BASE]: {
          // secure: false, // https接口需配置
          // ws: true, // 支持 websocket
          changeOrigin: true,
          target: env.VITE_APP_API_URL,
          rewrite: (path: string) =>
            path.replace(new RegExp('^' + env.VITE_APP_API_BASE), '')
        }
      },
      hmr: {
        overlay: false // 关闭热更新错误浮层（避免干扰开发）
      }
    },
    css: {
      postcss: {
        plugins: [
          autoprefixer({
            overrideBrowserslist: [
              'Android 4.1',
              'iOS 7.1',
              'Chrome > 31',
              'ff > 31',
              'ie >= 8'
            ]
          })
        ]
      },
      preprocessorOptions: {
        scss: {
          additionalData: `
            @use "@/assets/styles/variables" as vars;
            @use "@/assets/styles/mixins" as mixins;
          `
        }
      },
      modules: { localsConvention: 'camelCase' }
    },
    build: {
      sourcemap: true,
      manifest: true,
      minify: 'terser',
      terserOptions: { compress: { drop_console: true, drop_debugger: true } },
      cssMinify: 'lightningcss',
      // 分包核心配置，使用 rollup 将会 替代 assetsDir，需手动指定目录
      rollupOptions: {
        output: {
          entryFileNames: `${assetsDir}/js/[name]-[hash].js`,
          chunkFileNames: `${assetsDir}/js/[name]-[hash].js`,
          assetFileNames: `${assetsDir}/[ext]/[name]-[hash].[ext]`
        }
      }
    },
    define: { __APP_INFO__: JSON.stringify(__APP_INFO__), ...envMeta },
    preview: {
      port: 52453 // 匹配报错的端口，方便测试
    }
  }
})
