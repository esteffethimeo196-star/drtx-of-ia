/** Apparence Clerk alignée sur le thème sombre / vert du site */
export const clerkAppearance = {
  variables: {
    colorPrimary: '#22c55e',
    colorBackground: '#0a0a0a',
    colorInputBackground: '#141414',
    colorText: '#fafafa',
    colorTextSecondary: '#a1a1aa',
    borderRadius: '0.75rem',
  },
  elements: {
    card: 'border border-white/10 shadow-2xl',
    navbar: 'hidden',
    headerTitle: 'text-white',
    socialButtonsBlockButton: 'border-white/10',
    formButtonPrimary: 'bg-[#22c55e] hover:bg-[#4ade80] text-[#050505]',
  },
} as const
