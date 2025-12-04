'use client'

import React, { CSSProperties } from 'react'

export interface EtherealShadowsProps {
  sizing?: 'fill' | 'stretch'
  color?: string
  style?: CSSProperties
  className?: string
}

/**
 * Static ethereal shadow overlay with frosted glass effect
 * All animations removed for performance - only visual texture remains
 */
export function EtherealShadows({
  sizing = 'fill',
  color = 'rgba(128, 128, 128, 0.5)',
  style,
  className,
}: EtherealShadowsProps) {
  return (
    <div
      className={className}
      style={{
        overflow: 'hidden',
        position: 'relative',
        width: '100%',
        height: '100%',
        ...style,
      }}
    >
      {/* Static frosted glass / mist layer with subtle blur */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          filter: 'blur(8px)',
        }}
      >
        <div
          style={{
            backgroundColor: color,
            maskImage: `url('https://framerusercontent.com/images/ceBGguIpUU8luwByxuQz79t7To.png')`,
            maskSize: sizing === 'stretch' ? '100% 100%' : 'cover',
            maskRepeat: 'no-repeat',
            maskPosition: 'center',
            width: '100%',
            height: '100%',
            opacity: 0.6,
          }}
        />
      </div>

      {/* Subtle grain texture for depth */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
          backgroundRepeat: 'repeat',
          opacity: 0.08,
          pointerEvents: 'none',
        }}
      />
    </div>
  )
}
