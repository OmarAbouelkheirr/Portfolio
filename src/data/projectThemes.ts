// Per-project visual identity for the project detail page.
// Projects without an entry keep the default site look.

export type HeroFrame = 'browser' | 'phone' | 'window' | 'logo'

export interface ProjectTheme {
  /** Accent color used for buttons, kickers, and highlights. */
  accent: string
  /** "r, g, b" of the ambient glow behind the hero. */
  glow: string
  /** Image shown inside the hero frame. */
  heroImage: string
  /** Device frame drawn around the hero image. */
  frame: HeroFrame
  /** Optional image blurred softly behind the hero. */
  backdrop?: string
}

export const projectThemes: Record<string, ProjectTheme> = {
  nabra: {
    accent: '#e6c77a',
    glow: '20, 110, 80',
    heroImage: '/projects/covers/nabra-screen.webp',
    frame: 'phone',
  },
  platfit: {
    accent: '#2dd4bf',
    glow: '15, 118, 110',
    heroImage: '/projects/covers/platfit-logo.webp',
    frame: 'logo',
  },
  reboot: {
    accent: '#f0b03c',
    glow: '176, 112, 24',
    heroImage: '/projects/reboot/blocks.webp',
    frame: 'browser',
    backdrop: '/projects/reboot/blocks.webp',
  },
  'reboot-hub-tutor': {
    accent: '#9db0ff',
    glow: '70, 90, 210',
    heroImage: '/projects/covers/reboot-hub-tutor-chat.webp',
    frame: 'window',
  },
  taqyeem: {
    accent: '#6ea8ff',
    glow: '40, 100, 220',
    heroImage: '/projects/covers/taqyeem.webp',
    frame: 'browser',
    backdrop: '/projects/covers/taqyeem.webp',
  },
}

export function getProjectTheme(projectId: string): ProjectTheme | undefined {
  return projectThemes[projectId]
}
