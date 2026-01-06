'use client'

import React, { useState, useEffect } from 'react'
import { ThemeProvider } from 'theme-ui'
import theme from '@hackclub/theme'

export function HackClubThemeProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <>{children}</>
  }

  return <ThemeProvider theme={theme}>{children}</ThemeProvider>
}

