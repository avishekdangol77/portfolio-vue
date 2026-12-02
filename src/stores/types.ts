export interface LayoutStore {
  showingSidebar: boolean,
  locale: string,
  currentBreakpoint: 'xs' | 'sm' | 'md' | 'lg' | 'xl',
  preloaderDone: boolean,
}
