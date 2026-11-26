import type { Bucket, CardAction, FilterId, StatusKind } from './data'

export type ProjectType = 'standalone' | 'miniapp' | 'both'
export type FillLevel = 'empty' | 'progress' | 'done'
export type ItemStatus = 'idle' | 'progress' | 'error' | 'review' | 'done'
export type TestingPhase = 'collecting' | 'waiting_fix' | 'ready_to_retest'
export type IssueChannel = 'app' | 'miniapp'

export type StandaloneStage =
  | 'setup'
  | 'build'
  | 'testing'
  | 'moderation'
  | 'moderation_error'
  | 'published'

export type MiniappStage = 'setup' | 'preview' | 'published'
export type LaunchStage = StandaloneStage | MiniappStage

export type ReportStatus = 'draft' | 'sent' | 'fixed' | 'not_bug'

export interface NestedItem {
  id: string
  title: string
  status: ItemStatus
  note?: string
  fromPb?: boolean
  alwaysDone?: boolean
}

export interface LaunchCard {
  id: number
  group: 1 | 2 | 3 | 4 | 5 | 6
  title: string
  description: string
  standaloneOnly?: boolean
  promo?: boolean
  alert?: { title: string; text: string }
  items: NestedItem[]
  extraItems?: NestedItem[]
  actions: CardAction[]
}

export interface LaunchCardView {
  id: number
  group: 1 | 2 | 3 | 4 | 5 | 6
  title: string
  description: string
  promo?: boolean
  alert?: { title: string; text: string }
  status: { kind: StatusKind; label: string }
  bucket: Bucket
  items: Array<NestedItem & { kind: StatusKind; label: string }>
  actions: CardAction[]
}

export interface IssueReport {
  id: string
  text: string
  screenshotName?: string
  status: ReportStatus
  reply?: string
  buildVersion: string
  channel: IssueChannel
}

export interface ProjectCapabilities {
  steps: Array<{ title: string; caption: string }>
  stageOptions: Array<{ id: LaunchStage; label: string }>
  hasNativeBuild: boolean
  hasStoreModeration: boolean
  hasMiniappPreview: boolean
  hasStoreChecklist: boolean
  hasMiniappExtraItems: boolean
  defaultIssueChannel: IssueChannel
  issueChannels: IssueChannel[]
}

export const launchGroups = [
  { id: 1 as const, title: 'Магазины и документы' },
  { id: 2 as const, title: 'Внешний вид и контент' },
  { id: 3 as const, title: 'Точки продаж' },
  { id: 4 as const, title: 'Вход, бренды и лояльность' },
  { id: 5 as const, title: 'Интеграции и ключи' },
  { id: 6 as const, title: 'Дополнительные модули' },
]

export const standaloneSteps = [
  { title: 'Настройка', caption: 'Заполнение чек-листа' },
  { title: 'Сборка', caption: 'Сборка iOS и Android' },
  { title: 'Тестирование', caption: 'TestFlight и APK' },
  { title: 'Публикация', caption: 'Модерация и сторы' },
]

export const miniappSteps = [
  { title: 'Настройка', caption: 'Заполнение чек-листа' },
  { title: 'Предпросмотр', caption: 'Временная ссылка на тест' },
  { title: 'Размещение', caption: 'Постоянная ссылка' },
]

export const bothSteps = [
  { title: 'Настройка', caption: 'Заполнение чек-листа' },
  { title: 'Сборка', caption: 'Сборка iOS и Android' },
  { title: 'Тестирование', caption: 'TestFlight, APK и мини-апп' },
  { title: 'Публикация', caption: 'Сторы и размещение мини-аппа' },
]

export const standaloneStageOptions: { id: StandaloneStage; label: string }[] = [
  { id: 'setup', label: 'Настройка' },
  { id: 'build', label: 'Сборка' },
  { id: 'testing', label: 'Тестирование' },
  { id: 'moderation', label: 'Модерация' },
  { id: 'moderation_error', label: 'Ошибка модерации' },
  { id: 'published', label: 'Опубликовано' },
]

export const miniappStageOptions: { id: MiniappStage; label: string }[] = [
  { id: 'setup', label: 'Настройка' },
  { id: 'preview', label: 'Предпросмотр' },
  { id: 'published', label: 'Размещение' },
]

export const bothStageOptions = standaloneStageOptions

export const fillOptions: { id: FillLevel; label: string }[] = [
  { id: 'empty', label: 'Пусто (0%)' },
  { id: 'progress', label: 'В процессе (65%)' },
  { id: 'done', label: 'Готово (100%)' },
]

export const projectTypeOptions: { id: ProjectType; label: string }[] = [
  { id: 'standalone', label: 'Standalone' },
  { id: 'miniapp', label: 'Мини-апп' },
  { id: 'both', label: 'Standalone + MiniApp' },
]

export const issueChannelLabel: Record<IssueChannel, string> = {
  app: 'Приложение',
  miniapp: 'Мини-апп',
}

export function getProjectCapabilities(projectType: ProjectType): ProjectCapabilities {
  if (projectType === 'miniapp') {
    return {
      steps: miniappSteps,
      stageOptions: miniappStageOptions,
      hasNativeBuild: false,
      hasStoreModeration: false,
      hasMiniappPreview: true,
      hasStoreChecklist: false,
      hasMiniappExtraItems: true,
      defaultIssueChannel: 'miniapp',
      issueChannels: ['miniapp'],
    }
  }

  if (projectType === 'both') {
    return {
      steps: bothSteps,
      stageOptions: bothStageOptions,
      hasNativeBuild: true,
      hasStoreModeration: true,
      hasMiniappPreview: true,
      hasStoreChecklist: true,
      hasMiniappExtraItems: true,
      defaultIssueChannel: 'app',
      issueChannels: ['app', 'miniapp'],
    }
  }

  return {
    steps: standaloneSteps,
    stageOptions: standaloneStageOptions,
    hasNativeBuild: true,
    hasStoreModeration: true,
    hasMiniappPreview: false,
    hasStoreChecklist: true,
    hasMiniappExtraItems: false,
    defaultIssueChannel: 'app',
    issueChannels: ['app'],
  }
}

export const testingPhaseOptions: { id: TestingPhase; label: string }[] = [
  { id: 'collecting', label: 'Сбор замечаний' },
  { id: 'waiting_fix', label: 'Ожидание исправлений' },
  { id: 'ready_to_retest', label: 'Новая сборка готова' },
]

export const PROFILE_EMAIL = 'anna.smirnova@sever.ru'

export const PREVIEW_LINK = 'https://t.me/sever_bot/app?startapp=preview'
export const PUBLISHED_MINIAPP_LINK = 'https://t.me/sever_bot/app'

export const MODERATION_ERROR = {
  store: 'Google Play',
  reason:
    'Privacy Policy: ссылка на политику конфиденциальности недоступна или ведёт на страницу без политики.',
  fixSteps: [
    'Откройте ссылку политики в режиме инкогнито и убедитесь, что страница загружается без авторизации.',
    'Проверьте, что на странице есть актуальный текст политики на языке приложения.',
    'В Google Play Console обновите URL политики в разделе «Политика конфиденциальности».',
    'Сохраните изменения и нажмите «Отправить повторно».',
  ],
}

const policyItem: NestedItem = {
  id: 'policy',
  title: 'Политика и оферта',
  status: 'done',
  fromPb: true,
}

export const launchChecklist: LaunchCard[] = [
  {
    id: 1,
    group: 1,
    title: 'Аккаунты разработчиков',
    description: 'Подключите аккаунты компании для публикации.',
    standaloneOnly: true,
    alert: {
      title: 'Начните регистрацию заранее',
      text: 'Проверка компании в Apple занимает до 30 дней. Подайте заявку сейчас, пока настраиваете приложение.',
    },
    items: [
      { id: 'apple', title: 'Apple Developer', status: 'progress' },
      { id: 'google', title: 'Google Play Console', status: 'done', fromPb: true },
    ],
    actions: [
      { id: 'connect', label: 'Подключить', tone: 'primary' },
      { id: 'instruction', label: 'Инструкция', tone: 'secondary', icon: 'book' },
    ],
  },
  {
    id: 2,
    group: 1,
    title: 'Страница в сторах и документы',
    description: 'Материалы для магазинов и юридические ссылки.',
    standaloneOnly: true,
    items: [
      { id: 'store-page', title: 'Название, иконка, описание и скриншоты', status: 'progress' },
      { id: 'policy', title: 'Политика и оферта', status: 'done', fromPb: true },
    ],
    actions: [{ id: 'fill', label: 'Заполнить', tone: 'primary' }],
  },
  {
    id: 3,
    group: 2,
    title: 'Оформление и структура',
    description: 'Логотип, цвета, шрифты и структура экранов.',
    items: [
      { id: 'logo', title: 'Логотип', status: 'progress' },
      { id: 'theme', title: 'Цвета и шрифты', status: 'idle' },
      { id: 'menu', title: 'Нижнее меню и блоки', status: 'done', fromPb: true },
    ],
    actions: [{ id: 'configure', label: 'Настроить', tone: 'primary', icon: 'palette' }],
  },
  {
    id: 4,
    group: 2,
    title: 'Стартовый контент',
    description: 'Тексты и акции, которые гость увидит при входе.',
    items: [
      { id: 'welcome', title: 'Приветствие гостя', status: 'idle' },
      { id: 'banners', title: 'Баннеры и акции', status: 'idle' },
    ],
    actions: [
      { id: 'fill', label: 'Заполнить', tone: 'primary' },
      { id: 'order-help', label: 'Заказать помощь', tone: 'promo', icon: 'spark' },
    ],
  },
  {
    id: 5,
    group: 3,
    title: 'Точки на карте',
    description: 'Точки из админки клиента. Лимит: 3 из 5.',
    items: [
      {
        id: 'points',
        title: 'Точки продаж на карте',
        status: 'done',
        alwaysDone: true,
        note: 'Из админки клиента',
      },
      { id: 'hours', title: 'Укажите часы работы', status: 'idle' },
    ],
    actions: [
      { id: 'set-hours', label: 'Указать график', tone: 'primary' },
      { id: 'expand-limit', label: 'Расширить лимит', tone: 'promo', icon: 'spark' },
    ],
  },
  {
    id: 6,
    group: 4,
    title: 'Вход и анкета гостя',
    description: 'Способы входа, анкета и настройки брендов.',
    items: [
      { id: 'auth', title: 'Способы входа и анкета', status: 'done', fromPb: true },
      { id: 'brands', title: 'Настройки брендов', status: 'done', fromPb: true },
    ],
    extraItems: [policyItem],
    actions: [{ id: 'configure', label: 'Настроить', tone: 'primary' }],
  },
  {
    id: 7,
    group: 4,
    title: 'Ранги лояльности',
    description: 'Базовые сценарии и оформление рангов.',
    items: [
      { id: 'ranks-base', title: 'Базовые ранги и сценарии', status: 'done' },
      { id: 'ranks-design', title: 'Логотипы, переходы и описания', status: 'progress' },
    ],
    actions: [{ id: 'configure', label: 'Настроить', tone: 'primary' }],
  },
  {
    id: 8,
    group: 5,
    title: 'Ключи внешних систем',
    description: 'Касса, SMS и эквайринг. Проверку выполняет Премиум Бонус.',
    items: [
      { id: 'pos', title: 'Касса (iiko / 1C)', status: 'review' },
      {
        id: 'sms',
        title: 'SMS-центр',
        status: 'error',
        note: 'Премиум Бонус: не удалось проверить ключ SMS-центра. Проверьте логин и пароль.',
      },
      { id: 'acquiring', title: 'Эквайринг', status: 'done', fromPb: true },
    ],
    actions: [{ id: 'configure', label: 'Настроить', tone: 'primary' }],
  },
  {
    id: 9,
    group: 6,
    title: 'Каталог и товарный фид',
    description: 'Категории, позиции и синхронизация фида.',
    items: [
      { id: 'catalog', title: 'Категории и позиции', status: 'done', fromPb: true },
      { id: 'feed', title: 'Товарный фид', status: 'done', fromPb: true },
    ],
    actions: [{ id: 'open-catalog', label: 'Открыть', tone: 'primary' }],
  },
  {
    id: 10,
    group: 6,
    title: 'Доставка',
    description: 'Дайте гостям заказывать онлайн — прямо из приложения.',
    promo: true,
    items: [],
    actions: [{ id: 'request-connect', label: 'Запросить подключение', tone: 'promo', icon: 'spark' }],
  },
]

const statusMeta: Record<ItemStatus, { kind: StatusKind; label: string; bucket: Bucket }> = {
  idle: { kind: 'gray', label: 'Не начато', bucket: 'action' },
  progress: { kind: 'warning', label: 'В процессе', bucket: 'action' },
  error: { kind: 'error', label: 'Ошибка', bucket: 'action' },
  review: { kind: 'info', label: 'На проверке', bucket: 'review' },
  done: { kind: 'success', label: 'Готово', bucket: 'done' },
}

function resolveItemStatus(item: NestedItem, fill: FillLevel): ItemStatus {
  if (item.alwaysDone) return 'done'
  if (fill === 'done') return 'done'
  if (fill === 'empty') return 'idle'
  return item.status
}

function aggregateStatus(items: NestedItem[], fill: FillLevel, cardId: number): ItemStatus {
  if (items.length === 0) return 'idle'
  const resolved = items.map((item) => resolveItemStatus(item, fill))
  if (resolved.every((status) => status === 'done')) return 'done'
  if (resolved.some((status) => status === 'error')) return 'error'
  if (fill === 'progress' && cardId === 8 && resolved.some((status) => status === 'review')) return 'review'
  if (resolved.some((status) => status === 'review')) return 'review'
  if (resolved.some((status) => status === 'progress')) return 'progress'
  if (resolved.some((status) => status === 'idle')) return 'idle'
  return 'progress'
}

export function presentLaunchCards(projectType: ProjectType, fill: FillLevel): LaunchCardView[] {
  const caps = getProjectCapabilities(projectType)
  return launchChecklist
    .filter((card) => !(card.standaloneOnly && !caps.hasStoreChecklist))
    .map((card) => {
      const sourceItems = [
        ...card.items,
        ...(caps.hasMiniappExtraItems && card.extraItems ? card.extraItems : []),
      ]

      const items = sourceItems.map((item) => {
        const status = resolveItemStatus(item, fill)
        const meta = statusMeta[status]
        const showNote =
          (status === 'error' && item.note) ||
          (status === 'done' && item.note && (item.alwaysDone || item.fromPb))
        return {
          ...item,
          status,
          note: showNote ? item.note : undefined,
          kind: meta.kind,
          label: meta.label,
        }
      })

      if (card.promo) {
        return {
          id: card.id,
          group: card.group,
          title: card.title,
          description: card.description,
          promo: true,
          status: { kind: 'gray', label: 'Не подключено' },
          bucket: 'action' as Bucket,
          items: [],
          actions: card.actions,
        }
      }

      const cardStatus = statusMeta[aggregateStatus(sourceItems, fill, card.id)]

      let actions: CardAction[] = card.actions
      if (cardStatus.kind === 'success') {
        actions = card.actions.filter(
          (action) =>
            action.tone === 'promo' ||
            action.id === 'open-catalog' ||
            action.id === 'add-point' ||
            action.id === 'set-hours',
        )
      }

      // Card 8 in progress with error should still show as needing action; if only review without error use review badge
      let status = { kind: cardStatus.kind, label: cardStatus.label }
      if (fill === 'progress' && card.id === 8 && items.some((item) => item.status === 'error')) {
        status = { kind: 'error', label: 'Ошибка' }
      } else if (
        fill === 'progress' &&
        card.id === 8 &&
        items.some((item) => item.status === 'review') &&
        !items.some((item) => item.status === 'error')
      ) {
        status = statusMeta.review
      }

      return {
        id: card.id,
        group: card.group,
        title: card.title,
        description: card.description,
        alert: card.alert,
        status,
        bucket: status.kind === 'info' ? 'review' : cardStatus.bucket,
        items,
        actions,
      }
    })
}

export function launchPercent(
  projectType: ProjectType,
  stage: LaunchStage,
  fill: FillLevel,
): number {
  if (stage === 'setup') {
    if (fill === 'empty') return 0
    if (fill === 'done') return 100
    return 65
  }

  const caps = getProjectCapabilities(projectType)

  if (caps.hasNativeBuild) {
    if (stage === 'build') return 75
    if (stage === 'testing') return 95
    return 100
  }

  if (stage === 'preview') return 95
  return 100
}

export function filterLaunchCounts(cards: LaunchCardView[]): Record<FilterId, number> {
  return {
    all: cards.length,
    action: cards.filter((card) => card.bucket === 'action').length,
    review: cards.filter((card) => card.bucket === 'review').length,
    done: cards.filter((card) => card.bucket === 'done').length,
  }
}

export function stageToStepIndex(projectType: ProjectType, stage: LaunchStage): number {
  if (projectType === 'miniapp') {
    if (stage === 'preview') return 1
    if (stage === 'published') return 2
    return 0
  }
  if (stage === 'build') return 1
  if (stage === 'testing') return 2
  if (stage === 'moderation' || stage === 'moderation_error' || stage === 'published') return 3
  return 0
}

export function isStageValid(projectType: ProjectType, stage: LaunchStage): boolean {
  return getProjectCapabilities(projectType).stageOptions.some((option) => option.id === stage)
}

export function formatBuildVersion(buildNumber: number): string {
  return `1.0.0 (${buildNumber})`
}

export function createSeedReports(
  currentVersion: string,
  channels: IssueChannel[] = ['app'],
): IssueReport[] {
  const previousBuild = currentVersion.replace(/\((\d+)\)/, (_, n) => `(${Number(n) - 1})`)
  const reports: IssueReport[] = []

  if (channels.includes('app')) {
    reports.push(
      {
        id: 'r-app-2',
        text: 'Неверная сумма бонусов после оплаты',
        status: 'fixed',
        reply: 'Обновили расчёт бонусов. Проверьте в новой сборке.',
        buildVersion: previousBuild,
        channel: 'app',
      },
      {
        id: 'r-app-3',
        text: 'Неправильный порядок блоков на главной',
        status: 'not_bug',
        reply: 'Это не ошибка сборки. Порядок блоков меняется во вкладке «Дизайн приложения».',
        buildVersion: previousBuild,
        channel: 'app',
      },
    )
  }

  if (channels.includes('miniapp')) {
    reports.push(
      {
        id: 'r-mini-2',
        text: 'Кнопка «Открыть карту» не срабатывает в Telegram',
        status: 'fixed',
        reply: 'Исправили обработку deep-link в мини-приложении. Проверьте по ссылке.',
        buildVersion: previousBuild,
        channel: 'miniapp',
      },
      {
        id: 'r-mini-3',
        text: 'На узком экране обрезается заголовок акции',
        status: 'not_bug',
        reply: 'Это ограничение вёрстки канала. Заголовок сокращается в превью мессенджера.',
        buildVersion: previousBuild,
        channel: 'miniapp',
      },
    )
  }

  return reports
}

export function groupReportsByVersion(reports: IssueReport[]): Array<{ version: string; items: IssueReport[] }> {
  const order: string[] = []
  const map = new Map<string, IssueReport[]>()
  for (const report of reports) {
    if (!map.has(report.buildVersion)) {
      map.set(report.buildVersion, [])
      order.push(report.buildVersion)
    }
    map.get(report.buildVersion)!.push(report)
  }
  // Newest version first (higher build number)
  order.sort((a, b) => {
    const na = Number(a.match(/\((\d+)\)/)?.[1] ?? 0)
    const nb = Number(b.match(/\((\d+)\)/)?.[1] ?? 0)
    return nb - na
  })
  return order.map((version) => ({ version, items: map.get(version) ?? [] }))
}

export const helpTopics = [
  'Помощь с настройкой',
  'Ошибка в приложении',
  'Подключить модуль или новую функцию',
  'Доступы и роли сотрудников',
  'Другой вопрос',
] as const

export type HelpTopic = (typeof helpTopics)[number]
