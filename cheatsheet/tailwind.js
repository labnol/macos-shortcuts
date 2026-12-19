// Colours for the cheatsheet categories, read by the Tailwind script loaded just before
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        // Strict 5-color category palette
        cat: {
          ai: '#7c3aed',     // Purple: AI & Dictation
          comms: '#db2777',  // Pink: Comms / Apps
          search: '#2563eb', // Blue: Search / Capture
          code: '#d97706',   // Amber: Coding / Dev
          sys: '#059669',    // Green: System / Windows
        }
      }
    }
  }
}
