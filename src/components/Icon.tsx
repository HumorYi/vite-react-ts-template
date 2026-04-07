import type { ReactElement, SVGProps } from 'react'
import React from 'react'

// 直接加载图标，适用于 首屏 S
import Home from '@/assets/icons/vite.svg'
// 直接加载图标，适用于 首屏 E

// 定义图标名称类型（约束可使用的图标名）
type IconName = 'home' | 'user' | 'settings'

// 定义 Svg 扩展 类型（继承 SVG 原生属性）
interface SvgExtendProps extends SVGProps<SVGSVGElement> {
  title?: string // 可选：提示标题
}

// 定义 Icon 组件 Props 类型（继承 Svg 扩展）
interface IconProps extends SvgExtendProps {
  name: IconName // 必传：图标名称
  size?: number | string // 可选：尺寸，默认 20px
  color?: string // 可选：颜色，默认 currentColor
  fallback?: React.ReactNode // 可选：加载中占位符
}

// 只有当图标被使用时，对应的 SVG 文件才会被打包/加载
const iconMap: Record<
  IconName,
  React.LazyExoticComponent<React.FC<SvgExtendProps>> | React.FunctionComponent
> = {
  home: Home,
  user: lazy(() => import('@/assets/icons/vite.svg')),
  settings: lazy(() => import('@/assets/icons/vite.svg'))
}

export default function Icon({
  name,
  size = 20,
  color = 'currentColor',
  title = '',
  fallback = <IconLoading size={size} color={color} />,
  ...props
}: IconProps): ReactElement | null {
  const CurrentIcon = iconMap[name]

  if (!CurrentIcon) return null

  const Component = (
    <CurrentIcon
      style={{
        width: typeof size === 'number' ? `${size}px` : size,
        height: typeof size === 'number' ? `${size}px` : size,
        color,
        ...props.style
      }}
      fill={color}
      {...props}
      title={title}
    />
  )

  if (typeof CurrentIcon === 'function') return Component

  return <Suspense fallback={fallback}>{Component}</Suspense>
}
