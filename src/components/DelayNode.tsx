import React, { useEffect, useState } from 'react'

interface Props {
  node: React.ReactNode // 要延迟显示的占位节点
  delay?: number // 延迟时间，默认 100ms
}

/**
 * 延迟显示 node 的组件（避免 Suspense 快速加载时的闪烁）
 * @param node 占位节点（如 <div>加载中</div>）
 * @param delay 延迟时间（ms），默认 100ms
 */
export default function DelayNode({ node, delay = 100 }: Props) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    // 启动定时器，延迟后显示 node
    const timer = setTimeout(() => setShow(true), delay)

    // 组件卸载/依赖变化时清除定时器（避免内存泄漏）
    return () => clearTimeout(timer)
  }, [delay])

  // 延迟期间返回 null（不显示任何内容），延迟后显示传入的 node
  return show ? node : null
}
