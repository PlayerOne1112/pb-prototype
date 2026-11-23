export type Platform = 'ios' | 'android'
export type ThemeMode = 'light' | 'dark'
export type EditorSection = 'palette' | 'home' | 'navigation' | 'catalog' | 'splash' | 'icon' | 'shop'
export type BlockPanel = 'appearance' | 'content'
export type BlockKind = 'loyalty' | 'banners' | 'places' | 'products' | 'greeting'
export type DisplayMode = 'carousel' | 'grid' | 'single'
export type Audience = 'all' | 'auth' | 'guest'
export type MenuIcon = 'home' | 'coffee' | 'qr' | 'gift' | 'ellipsis' | 'user' | 'wallet' | 'map' | 'receipt'

export interface Block {
  id: string
  kind: BlockKind
  title: string
  hidden: boolean
  display: DisplayMode
  audience: Audience
  cities: string[]
  platforms: Record<Platform, boolean>
}

export interface MenuItem {
  id: string
  label: string
  icon: MenuIcon
  hidden: boolean
  fixed?: boolean
}

export interface Tokens {
  accent: string
  background: string
  text: string
  headingFont: string
  bodyFont: string
  radius: number
  gap: number
}

export type Selection = { scope: 'block' | 'tabs' | 'drawer'; id: string }

export interface BuilderState {
  blocks: Block[]
  tabs: MenuItem[]
  drawer: MenuItem[]
  tokens: Tokens
  platform: Platform
  theme: ThemeMode
  section: EditorSection
  blockPanel: BlockPanel
  selection: Selection | null
  zoom: number
}

export type BuilderAction =
  | { type: 'select'; selection: Selection }
  | { type: 'clear-selection' }
  | { type: 'set-section'; section: EditorSection }
  | { type: 'set-block-panel'; panel: BlockPanel }
  | { type: 'set-platform'; platform: Platform }
  | { type: 'set-theme'; theme: ThemeMode }
  | { type: 'set-zoom'; zoom: number }
  | { type: 'patch-tokens'; patch: Partial<Tokens> }
  | { type: 'patch-block'; id: string; patch: Partial<Block> }
  | { type: 'toggle-block'; id: string }
  | { type: 'reorder-blocks'; from: number; to: number }
  | { type: 'add-block'; kind: BlockKind }
  | { type: 'toggle-menu'; scope: 'tabs' | 'drawer'; id: string }
  | { type: 'reorder-menu'; scope: 'tabs' | 'drawer'; from: number; to: number }
  | { type: 'rename-menu'; scope: 'tabs' | 'drawer'; id: string; label: string }

export const sectionLabels: Record<EditorSection, string> = {
  palette: 'Цвета и тема',
  home: 'Стартовый экран',
  navigation: 'Навигация',
  catalog: 'Каталог',
  splash: 'Экран загрузки',
  icon: 'Иконка',
  shop: 'Магазин',
}

export const platformOptions: { id: Platform; label: string }[] = [
  { id: 'ios', label: 'iOS' },
  { id: 'android', label: 'Android' },
]

export const themeOptions: { id: ThemeMode; label: string }[] = [
  { id: 'light', label: 'Светлая тема' },
  { id: 'dark', label: 'Тёмная тема' },
]

export const displayOptions: { id: DisplayMode; label: string }[] = [
  { id: 'carousel', label: 'Карусель' },
  { id: 'grid', label: 'Сетка' },
  { id: 'single', label: 'Одиночный' },
]

export const audienceOptions: { id: Audience; label: string }[] = [
  { id: 'all', label: 'Всем' },
  { id: 'auth', label: 'Только авторизованным' },
  { id: 'guest', label: 'Только гостям' },
]

export const cityOptions = ['all', 'Москва', 'Санкт-Петербург'] as const

export const fontOptions = [
  { id: 'Inter, sans-serif', label: 'Inter' },
  { id: 'Georgia, "Times New Roman", serif', label: 'Georgia' },
  { id: 'ui-sans-serif, system-ui, sans-serif', label: 'Системный' },
]

export const zoomSteps = [80, 90, 100, 110, 120, 130]

const blockCopy: Record<BlockKind, { title: string }> = {
  loyalty: { title: '' },
  banners: { title: 'Акция' },
  places: { title: 'Заведения' },
  products: { title: 'Рекомендуем' },
  greeting: { title: 'Рады вас видеть' },
}

export const blockMeta: Record<BlockKind, { label: string; description: string; titleLabel?: string; hasDisplay?: boolean }> = {
  loyalty: {
    label: 'Карта гостя',
    description: 'Бонусный баланс и QR-код',
  },
  banners: {
    label: 'Слайдер баннеров',
    description: 'Акции на главном экране',
    titleLabel: 'Заголовок блока',
    hasDisplay: true,
  },
  places: {
    label: 'Список заведений',
    description: 'Адреса и часы работы',
    titleLabel: 'Заголовок блока',
  },
  products: {
    label: 'Рекомендуемые товары',
    description: 'Подборка из каталога',
    titleLabel: 'Заголовок блока',
  },
  greeting: {
    label: 'Приветствие гостя',
    description: 'Фраза, которую гость видит после входа',
    titleLabel: 'Текст приветствия',
  },
}

export const libraryOrder: BlockKind[] = ['loyalty', 'banners', 'places', 'products', 'greeting']

const defaultTabs: MenuItem[] = [
  { id: 'home', label: 'Главная', icon: 'home', hidden: false },
  { id: 'menu', label: 'Меню', icon: 'coffee', hidden: false },
  { id: 'qr', label: 'QR-код', icon: 'qr', hidden: false, fixed: true },
  { id: 'promos', label: 'Акции', icon: 'gift', hidden: false },
  { id: 'more', label: 'Ещё', icon: 'ellipsis', hidden: false },
]

const defaultDrawer: MenuItem[] = [
  { id: 'profile', label: 'Профиль', icon: 'user', hidden: false },
  { id: 'points', label: 'Мои баллы', icon: 'wallet', hidden: false },
  { id: 'venues', label: 'Заведения', icon: 'map', hidden: false },
  { id: 'history', label: 'История заказов', icon: 'receipt', hidden: false },
]

export function createBlock(kind: BlockKind): Block {
  return {
    id: kind,
    kind,
    title: blockCopy[kind].title,
    hidden: false,
    display: 'carousel',
    audience: 'all',
    cities: ['all'],
    platforms: { ios: true, android: true },
  }
}

export function createBuilderState(): BuilderState {
  return {
    blocks: (['loyalty', 'banners', 'places', 'products'] as BlockKind[]).map(createBlock),
    tabs: defaultTabs.map((item) => ({ ...item })),
    drawer: defaultDrawer.map((item) => ({ ...item })),
    tokens: {
      accent: '#4A3428',
      background: '#F6F1EA',
      text: '#3F2A1D',
      headingFont: fontOptions[0].id,
      bodyFont: fontOptions[0].id,
      radius: 16,
      gap: 12,
    },
    platform: 'ios',
    theme: 'light',
    section: 'home',
    blockPanel: 'appearance',
    selection: null,
    zoom: 100,
  }
}

export function cityLabel(city: string) {
  return city === 'all' ? 'Все города' : city
}

export function toggleCity(current: string[], city: string) {
  if (city === 'all') return ['all']
  const without = current.filter((item) => item !== 'all' && item !== city)
  const next = current.includes(city) ? without : [...without, city]
  return next.length === 0 ? ['all'] : next
}

export function normalizeHex(value: string) {
  const trimmed = value.trim()
  const withHash = trimmed.startsWith('#') ? trimmed : `#${trimmed}`
  return /^#[0-9a-fA-F]{6}$/.test(withHash) ? withHash.toLowerCase() : null
}

export function moveItem<T>(items: T[], from: number, to: number) {
  if (from === to || from < 0 || to < 0 || from >= items.length || to >= items.length) return items
  const next = items.slice()
  const [item] = next.splice(from, 1)
  next.splice(to, 0, item)
  return next
}

export function moveFlexible(items: MenuItem[], from: number, to: number) {
  if (from === to || items[from]?.fixed || items[to]?.fixed) return items
  const slots = items.flatMap((item, index) => (item.fixed ? [] : [index]))
  const flex = slots.map((index) => items[index])
  const fromFlex = flex.findIndex((item) => item.id === items[from]?.id)
  const toFlex = flex.findIndex((item) => item.id === items[to]?.id)
  if (fromFlex < 0 || toFlex < 0) return items
  const moved = moveItem(flex, fromFlex, toFlex)
  const next = items.slice()
  slots.forEach((slot, index) => {
    next[slot] = moved[index]
  })
  return next
}

export function contentAction(type: BuilderAction['type']) {
  return (
    type === 'patch-tokens' ||
    type === 'patch-block' ||
    type === 'toggle-block' ||
    type === 'reorder-blocks' ||
    type === 'add-block' ||
    type === 'toggle-menu' ||
    type === 'reorder-menu' ||
    type === 'rename-menu'
  )
}

export function reduceBuilder(state: BuilderState, action: BuilderAction): BuilderState {
  switch (action.type) {
    case 'select':
      if (action.selection.scope === 'block') {
        return {
          ...state,
          selection: action.selection,
          section: 'home',
          blockPanel: state.section === 'home' ? state.blockPanel : 'appearance',
        }
      }
      return { ...state, selection: action.selection, section: 'navigation' }
    case 'clear-selection':
      return { ...state, selection: null }
    case 'set-section':
      if (action.section === 'shop' || action.section === state.section) return state
      return { ...state, section: action.section, selection: null }
    case 'set-block-panel':
      return { ...state, blockPanel: action.panel }
    case 'set-platform':
      return { ...state, platform: action.platform }
    case 'set-theme':
      return { ...state, theme: action.theme }
    case 'set-zoom':
      return { ...state, zoom: action.zoom }
    case 'patch-tokens':
      return { ...state, tokens: { ...state.tokens, ...action.patch } }
    case 'patch-block':
      return {
        ...state,
        blocks: state.blocks.map((block) => (block.id === action.id ? { ...block, ...action.patch } : block)),
      }
    case 'toggle-block':
      return {
        ...state,
        blocks: state.blocks.map((block) => (block.id === action.id ? { ...block, hidden: !block.hidden } : block)),
      }
    case 'reorder-blocks': {
      const blocks = moveItem(state.blocks, action.from, action.to)
      return blocks === state.blocks ? state : { ...state, blocks }
    }
    case 'add-block': {
      if (state.blocks.some((block) => block.kind === action.kind)) return state
      const block = createBlock(action.kind)
      return {
        ...state,
        blocks: [...state.blocks, block],
        selection: { scope: 'block', id: block.id },
        section: 'home',
        blockPanel: 'appearance',
      }
    }
    case 'toggle-menu':
      return {
        ...state,
        [action.scope]: state[action.scope].map((item) =>
          item.id === action.id && !item.fixed ? { ...item, hidden: !item.hidden } : item,
        ),
      }
    case 'reorder-menu': {
      const items = moveFlexible(state[action.scope], action.from, action.to)
      return items === state[action.scope] ? state : { ...state, [action.scope]: items }
    }
    case 'rename-menu':
      return {
        ...state,
        [action.scope]: state[action.scope].map((item) =>
          item.id === action.id ? { ...item, label: action.label } : item,
        ),
      }
    default:
      return state
  }
}

export interface Palette {
  background: string
  text: string
  muted: string
  card: string
  accent: string
  accentInk: string
  onAccent: string
  promo: string
  line: string
  headingFont: string
  bodyFont: string
  radius: number
  gap: number
  dark: boolean
}

function hexToRgb(hex: string) {
  const value = hex.replace('#', '')
  if (value.length !== 6) return { r: 0, g: 0, b: 0 }
  return {
    r: Number.parseInt(value.slice(0, 2), 16),
    g: Number.parseInt(value.slice(2, 4), 16),
    b: Number.parseInt(value.slice(4, 6), 16),
  }
}

export function mixHex(from: string, to: string, amount: number) {
  const start = hexToRgb(from)
  const end = hexToRgb(to)
  const channel = (a: number, b: number) => Math.round(a + (b - a) * amount)
  return `#${[channel(start.r, end.r), channel(start.g, end.g), channel(start.b, end.b)]
    .map((part) => part.toString(16).padStart(2, '0'))
    .join('')}`
}

function contrastText(hex: string) {
  const { r, g, b } = hexToRgb(hex)
  return (r * 299 + g * 587 + b * 114) / 1000 > 160 ? '#1A1410' : '#FFFFFF'
}

export function paletteFor(tokens: Tokens, theme: ThemeMode): Palette {
  const dark = theme === 'dark'
  const background = dark ? '#1A1410' : tokens.background
  const text = dark ? '#F6F1EA' : tokens.text
  return {
    background,
    text,
    muted: dark ? 'rgba(246, 241, 234, 0.64)' : mixHex(tokens.text, tokens.background, 0.42),
    card: dark ? '#2C241E' : '#FFFFFF',
    accent: tokens.accent,
    accentInk: dark ? mixHex(tokens.accent, '#F8F4EF', 0.72) : tokens.accent,
    onAccent: contrastText(tokens.accent),
    promo: mixHex(tokens.accent, dark ? '#8A7162' : '#FFFFFF', dark ? 0.38 : 0.78),
    line: dark ? 'rgba(246, 241, 234, 0.12)' : mixHex(tokens.text, tokens.background, 0.84),
    headingFont: tokens.headingFont,
    bodyFont: tokens.bodyFont,
    radius: tokens.radius,
    gap: tokens.gap,
    dark,
  }
}

export function screenTitle(section: EditorSection) {
  return sectionLabels[section]
}
