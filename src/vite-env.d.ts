/// <reference types="vite/client" />

declare module 'pdfjs-dist/build/pdf.worker.min.mjs?url' {
  const src: string;
  export default src;
}

interface RheoDesktopBridge {
  isElectron: boolean;
  getFullscreen: () => Promise<boolean>;
  toggleFullscreen: () => Promise<boolean>;
  setFullscreen: (value: boolean) => Promise<boolean>;
  onFullscreenChange: (callback: (isFullscreen: boolean) => void) => () => void;
}

interface Window {
  rheoDesktop?: RheoDesktopBridge;
}
