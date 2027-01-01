import React, { useState } from 'react'

const FALLBACK_ICON = '/repo/CydiaIcon.png'

interface GlossyImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string
  alt: string
  size?: number
  borderRadius?: string
  fallbackSrc?: string
}

export default function GlossyImage({
  src,
  alt,
  size = 56,
  borderRadius = '22%',
  fallbackSrc = FALLBACK_ICON,
  style,
  className,
  ...props
}: GlossyImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const resolvedSrc = !src || failedSrc === src ? fallbackSrc : src

  return (
    <div
      className={className ? `ios-glossy-icon ${className}` : 'ios-glossy-icon'}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderRadius,
        ...style
      }}
    >
      <img
        src={resolvedSrc}
        alt={alt}
        loading='lazy'
        onError={() => {
          if (resolvedSrc !== fallbackSrc) {
            setFailedSrc(src)
          }
        }}
        {...props}
      />
      <div className='ios-glossy-icon-sheen' aria-hidden='true' />
    </div>
  )
}
