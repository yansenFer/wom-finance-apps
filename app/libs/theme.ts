export const spacing = {
  xs: 6,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
}

export const radius = {
  sm: 6,
  md: 10,
  lg: 14,
}

export const type = {
  h1: 24,
  h2: 20,
  body: 16,
  small: 13,
}

export const colors = {
  primary: '#2563EB',
  onPrimary: '#FFFFFF',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceVariant: '#F1F5F9',
  onSurface: '#0F172A',
  onSurfaceVariant: '#64748B',
  outline: '#E2E8F0',
  error: '#DC2626',
}

export const theme = { spacing, radius, type, colors }
export type Theme = typeof theme
