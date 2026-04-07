interface Props {
  size?: number | string
  color?: string
}

export default function IconLoading({
  size = 20,
  color = 'currentColor'
}: Props) {
  const sizeStyle = {
    width: typeof size === 'number' ? `${size}px` : size,
    height: typeof size === 'number' ? `${size}px` : size,
    opacity: 0, // 透明占位，加载完成后无切换感
    display: 'inline-block',
    color,
    // borderRadius: '2px',
    // background: '#f0f0f0'
  }

  return <span style={sizeStyle} />
}
