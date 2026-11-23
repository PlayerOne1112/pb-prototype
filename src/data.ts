export type StatusKind = 'gray' | 'warning' | 'info' | 'success' | 'error'
export type Bucket = 'action' | 'review' | 'done'
export type FilterId = 'all' | Bucket
export type ActionId =
  | 'connect-apple'
  | 'instruction'
  | 'store-materials'
  | 'manage-points'
  | 'buy-limit'
  | 'constructor'
  | 'preview'
  | 'promos'
  | 'order-content'
  | 'auth-settings'
  | 'upload-logo'
  | 'logo-guide'
  | 'choose-font'
  | 'materials-guide'
  | 'connect'
  | 'fill'
  | 'configure'
  | 'open-catalog'
  | 'order-help'
  | 'expand-limit'
  | 'request-connect'
  | 'request-build'
  | 'publish'
  | 'report-bug'
  | 'resubmit'
  | 'add-point'
  | 'set-hours'

export interface CheckItem {
  title: string
  detail: string
  done: boolean
  error?: boolean
  aside?: string
  keepAside?: boolean
  doneDetail?: string
}

export interface ServiceItem {
  name: string
  detail: string
  state: 'success' | 'info'
}

export interface CardAction {
  id: ActionId
  label: string
  tone: 'primary' | 'secondary' | 'promo'
  icon?: 'book' | 'refresh' | 'plus' | 'spark' | 'palette'
  demoLabel?: string
  demoTone?: CardAction['tone']
}

export interface ChecklistCard {
  id: number
  group: 1 | 2 | 3 | 4 | 5 | 6 | 7
  title: string
  description: string
  marks: { label: string; tone: 'critical' | 'required' | 'module' | 'limit' }[]
  status: { kind: StatusKind; label: string }
  bucket: Bucket
  progress: { done: number; total: number } | null
  defaultExpanded: boolean
  items?: CheckItem[]
  clientItems?: CheckItem[]
  services?: ServiceItem[]
  upsell?: string
  alert?: { title: string; text: string }
  actions: CardAction[]
}

export const groups = [
  { id: 1 as const, title: 'Магазины приложений и юридические данные' },
  { id: 2 as const, title: 'Местоположение и точки продаж' },
  { id: 3 as const, title: 'Внешний вид и контент' },
  { id: 4 as const, title: 'Вход гостя' },
  { id: 5 as const, title: 'Касса и интеграции' },
  { id: 6 as const, title: 'Каталог' },
  { id: 7 as const, title: 'Доставка' },
]

export const launchSteps = [
  {
    title: 'Настройка',
    caption: 'Вы заполняете данные и дизайн',
  },
  {
    title: 'Сборка',
    caption: 'Компиляция iOS и Android версий',
  },
  {
    title: 'Тестирование',
    caption: 'Передача ссылок TestFlight и APK на приёмку',
  },
  {
    title: 'Публикация в сторах',
    caption: 'Публикация в App Store и Google Play',
  },
]

export const filterOptions: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'Все шаги' },
  { id: 'action', label: 'Требуют ваших действий' },
  { id: 'review', label: 'На проверке' },
  { id: 'done', label: 'Готово' },
]

export const checklist: ChecklistCard[] = [
  {
    id: 1,
    group: 1,
    title: 'Аккаунт Apple Developer',
    description: 'Подключите аккаунт компании.',
    alert: {
      title: 'Начните регистрацию заранее',
      text: 'Проверка компании в Apple занимает до 30 дней. Подайте заявку сейчас, пока настраиваете приложение.',
    },
    marks: [],
    status: { kind: 'warning', label: 'В процессе' },
    bucket: 'action',
    progress: null,
    defaultExpanded: false,
    actions: [
      { id: 'connect-apple', label: 'Подключить Apple Developer', tone: 'primary' },
      { id: 'instruction', label: 'Открыть инструкцию', tone: 'secondary', icon: 'book' },
    ],
  },
  {
    id: 2,
    group: 1,
    title: 'Аккаунт Google Play Console',
    description: 'Параметры аккаунта уже переданы и подтверждены.',
    marks: [],
    status: { kind: 'success', label: 'Готово' },
    bucket: 'done',
    progress: null,
    defaultExpanded: false,
    actions: [],
  },
  {
    id: 3,
    group: 1,
    title: 'Страница в App Store и Google Play',
    description: 'Добавьте название, иконку, описание и снимки экрана.',
    marks: [],
    status: { kind: 'warning', label: 'Черновик' },
    bucket: 'action',
    progress: null,
    defaultExpanded: false,
    actions: [
      { id: 'store-materials', label: 'Заполнить материалы для сторов', tone: 'primary' },
      { id: 'materials-guide', label: 'Требования к материалам', tone: 'secondary', icon: 'book' },
    ],
  },
  {
    id: 4,
    group: 1,
    title: 'Политика и оферта',
    description: 'Ссылки на документы компании уже добавлены.',
    marks: [],
    status: { kind: 'success', label: 'Готово' },
    bucket: 'done',
    progress: null,
    defaultExpanded: false,
    actions: [],
  },
  {
    id: 5,
    group: 2,
    title: 'Страны и города',
    description: 'Россия: Москва и Санкт-Петербург. Контент фильтруется по городу.',
    marks: [],
    status: { kind: 'success', label: 'Готово' },
    bucket: 'done',
    progress: null,
    defaultExpanded: false,
    actions: [],
  },
  {
    id: 6,
    group: 2,
    title: 'Точки продаж на карте',
    description: 'Адреса, часы работы и телефоны заполнены для 3 точек из 5.',
    marks: [],
    status: { kind: 'success', label: 'Готово' },
    bucket: 'done',
    progress: null,
    defaultExpanded: false,
    actions: [{ id: 'buy-limit', label: 'Расширить лимит точек', tone: 'promo', icon: 'spark' }],
  },
  {
    id: 7,
    group: 3,
    title: 'Логотип',
    description: 'Файл отклонён: размер больше 5 МБ. Загрузите изображение заново.',
    marks: [],
    status: { kind: 'error', label: 'Ошибка' },
    bucket: 'action',
    progress: null,
    defaultExpanded: false,
    actions: [
      { id: 'upload-logo', label: 'Загрузить снова', tone: 'primary' },
      { id: 'logo-guide', label: 'Требования к файлу', tone: 'secondary', icon: 'book' },
    ],
  },
  {
    id: 8,
    group: 3,
    title: 'Фирменные цвета',
    description: 'Цвета и скругления уже заданы по брендбуку.',
    marks: [],
    status: { kind: 'success', label: 'Готово' },
    bucket: 'done',
    progress: null,
    defaultExpanded: false,
    actions: [],
  },
  {
    id: 9,
    group: 3,
    title: 'Шрифт',
    description: 'Выберите шрифт для заголовков и основного текста.',
    marks: [],
    status: { kind: 'gray', label: 'Не начато' },
    bucket: 'action',
    progress: null,
    defaultExpanded: false,
    actions: [{ id: 'choose-font', label: 'Выбрать шрифт', tone: 'primary' }],
  },
  {
    id: 18,
    group: 3,
    title: 'Нижнее меню',
    description: 'Пять пунктов меню и кнопка QR-кода уже настроены.',
    marks: [],
    status: { kind: 'success', label: 'Готово' },
    bucket: 'done',
    progress: null,
    defaultExpanded: false,
    actions: [],
  },
  {
    id: 10,
    group: 3,
    title: 'Приветствие гостя',
    description: 'Напишите фразу, которую гость увидит после входа.',
    marks: [],
    status: { kind: 'gray', label: 'Не начато' },
    bucket: 'action',
    progress: null,
    defaultExpanded: false,
    actions: [
      { id: 'promos', label: 'Написать текст', tone: 'primary' },
      { id: 'order-content', label: 'Заказать наполнение', tone: 'promo', icon: 'spark' },
    ],
  },
  {
    id: 11,
    group: 4,
    title: 'Способы входа',
    description: 'Гость входит по телефону или через VK ID.',
    marks: [],
    status: { kind: 'success', label: 'Готово' },
    bucket: 'done',
    progress: null,
    defaultExpanded: false,
    actions: [],
  },
  {
    id: 12,
    group: 4,
    title: 'Анкета гостя',
    description: 'Имя, дата рождения и согласия уже настроены.',
    marks: [],
    status: { kind: 'success', label: 'Готово' },
    bucket: 'done',
    progress: null,
    defaultExpanded: false,
    actions: [],
  },
  {
    id: 13,
    group: 5,
    title: 'Касса и отправка кодов',
    description: 'Доступы переданы. Специалисты проверяют подключение, это займет 1-2 дня.',
    marks: [],
    status: { kind: 'info', label: 'На проверке' },
    bucket: 'review',
    progress: null,
    defaultExpanded: false,
    actions: [{ id: 'auth-settings', label: 'Открыть интеграции', tone: 'primary' }],
  },
  {
    id: 14,
    group: 6,
    title: 'Каталог товаров',
    description: 'Структура меню, карточки и модификаторы настроены.',
    marks: [],
    status: { kind: 'success', label: 'Готово' },
    bucket: 'done',
    progress: null,
    defaultExpanded: false,
    actions: [],
  },
  {
    id: 15,
    group: 6,
    title: 'Товарный фид',
    description: 'Фид загружен и синхронизируется без ошибок.',
    marks: [],
    status: { kind: 'success', label: 'Готово' },
    bucket: 'done',
    progress: null,
    defaultExpanded: false,
    actions: [],
  },
  {
    id: 16,
    group: 7,
    title: 'Зоны доставки и оплата',
    description: 'Зоны и эквайринг уже привязаны к точкам.',
    marks: [],
    status: { kind: 'success', label: 'Готово' },
    bucket: 'done',
    progress: null,
    defaultExpanded: false,
    actions: [],
  },
]

function resolveItem(item: CheckItem, demo: boolean): CheckItem {
  const done = demo || item.done
  return {
    ...item,
    done,
    error: demo ? false : item.error,
    detail: done && item.doneDetail ? item.doneDetail : item.detail,
    aside: item.aside && (item.keepAside || !done) ? item.aside : undefined,
  }
}

export function presentCard(card: ChecklistCard, demo: boolean): ChecklistCard {
  return {
    ...card,
    bucket: demo ? 'done' : card.bucket,
    status: demo ? { kind: 'success', label: 'Готово' } : card.status,
    progress: card.progress
      ? {
          done: demo ? card.progress.total : card.progress.done,
          total: card.progress.total,
        }
      : null,
    items: card.items?.map((item) => resolveItem(item, demo)),
    clientItems: card.clientItems?.map((item) => resolveItem(item, demo)),
    services: card.services?.map((service) =>
      demo
        ? {
            ...service,
            state: 'success' as const,
            detail: service.state === 'success' ? service.detail : 'Подключено и синхронизировано.',
          }
        : service,
    ),
    actions: card.actions.map((action) => ({
      ...action,
      label: demo && action.demoLabel ? action.demoLabel : action.label,
      tone: demo && action.demoTone ? action.demoTone : action.tone,
    })),
  }
}

export function filterCounts(cards: ChecklistCard[]): Record<FilterId, number> {
  return {
    all: cards.length,
    action: cards.filter((card) => card.bucket === 'action').length,
    review: cards.filter((card) => card.bucket === 'review').length,
    done: cards.filter((card) => card.bucket === 'done').length,
  }
}
