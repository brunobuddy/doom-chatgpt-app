// DOOM Player using js-dos with auto-start

// Declare the global Dos function from js-dos library
interface DosOptions {
  url: string
  autoStart?: boolean
  style?: 'none' | 'hidden' | 'default'
  kiosk?: boolean
  noSideBar?: boolean
  noFullscreen?: boolean
  noSocialLinks?: boolean
  mouseCapture?: boolean
  onEvent?: (event: string, arg?: unknown) => void
}

declare function Dos(
  element: HTMLElement,
  options: DosOptions
): Promise<unknown>

const DOOM_BUNDLE_URL = 'https://v8.js-dos.com/bundles/doom.jsdos'

function showError(message: string): void {
  const loadingText = document.getElementById('loading-text')
  if (loadingText) {
    loadingText.textContent = message
    loadingText.style.color = '#ff4444'
  }
}

function hideLoadingOverlay(): void {
  const overlay = document.getElementById('loading-overlay')
  if (overlay) {
    overlay.style.display = 'none'
  }
}

function updateLoadingText(text: string): void {
  const loadingText = document.getElementById('loading-text')
  if (loadingText) {
    loadingText.textContent = text
  }
}

async function init(): Promise<void> {
  console.log('DOOM Player initializing with auto-start...')

  const container = document.getElementById('dos')
  if (!container) {
    showError('Error: Container not found')
    return
  }

  try {
    updateLoadingText('Loading DOOM...')

    // Initialize js-dos with auto-start and hidden UI
    await Dos(container, {
      url: DOOM_BUNDLE_URL,
      autoStart: true,
      style: 'none',
      kiosk: true,
      noSideBar: true,
      noFullscreen: true,
      noSocialLinks: true,
      mouseCapture: false,
      onEvent: (event: string) => {
        console.log('js-dos event:', event)
        if (event === 'bnd-play' || event === 'ci-ready') {
          hideLoadingOverlay()
        }
      }
    })

    console.log('DOOM initialized successfully')
  } catch (error) {
    console.error('Failed to load DOOM:', error)
    showError('Failed to load DOOM. Please refresh and try again.')
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    init().catch(console.error)
  })
} else {
  init().catch(console.error)
}
