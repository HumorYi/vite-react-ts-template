/// <reference types="vite-plugin-svgr/client" />

// 扩展 SVG 模块类型，支持默认导入
declare module '*.svg' {
  import type { FunctionComponent, SVGProps } from 'react';
  // 定义 SVG 组件类型：支持所有 SVG props + 自定义 props（如 title）
  const ReactComponent: FunctionComponent<SVGProps<SVGSVGElement> & { title?: string }>;
  export default ReactComponent;
}