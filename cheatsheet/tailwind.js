// Colours for the cheatsheet categories, read by the Tailwind script loaded just before
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        cat: {
          ai: '#7c3aed',      // Purple: AI & Dictation
          comms: '#db2777',   // Pink: Messages & Comms
          search: '#2563eb',  // Blue: Search, Capture & Utilities
          code: '#d97706',    // Amber: Code & Development
          sys: '#059669',     // Green: Window Management & System
        }
      }
    }
  }
}
