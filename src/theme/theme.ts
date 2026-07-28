export const draculaColors = {
    background: '#282a36',
    currentLine: '#44475a',
    foreground: '#f8f8f2',
    comment: '#6272a4',
    cyan: '#8be9fd',
    green: '#50fa7b',
    orange: '#ffb86c',
    pink: '#ff79c6',
    purple: '#bd93f9',
    red: '#ff5555',
    yellow: '#f1fa8c',
} as const;

export const theme = {
    colors: draculaColors,
    fonts: {
        sans: ['Poppins', 'sans-serif'],
        mono: ['"Fira Code"', 'monospace'],
    },
    transitions: {
        default: '300ms ease-in-out',
        fast: '150ms ease-in-out',
    },
    borderRadius: {
        sm: '0.375rem',
        md: '0.5rem',
        lg: '0.75rem',
        xl: '1rem',
        full: '9999px',
    },
} as const;

export type Theme = typeof theme;