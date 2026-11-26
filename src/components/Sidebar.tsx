import { useEffect, useMemo, useRef, useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import {
  Bell,
  Check,
  ChevronDown,
  Coffee,
  Database,
  Headset,
  KeyRound,
  Languages,
  LayoutDashboard,
  LineChart,
  MapPin,
  Megaphone,
  MessageSquareText,
  Package,
  Palette,
  Puzzle,
  Rocket,
  Store,
  ThumbsUp,
} from 'lucide-react'
import type { ProjectType } from '../launchData'
import { Button, cx } from './ui'

type MenuName = 'switcher' | 'bell' | 'profile'

type NavChild = { label: string }

type NavItem = {
  icon: LucideIcon
  label: string
  badge?: string
  children?: NavChild[]
}

function buildNavItems(projectType: ProjectType, launchCompleted: boolean): NavItem[] {
  const items: NavItem[] = []

  if (!launchCompleted) {
    items.push({ icon: Rocket, label: 'Запуск проекта', badge: 'progress' })
  }

  items.push(
    { icon: LayoutDashboard, label: 'Дашборд' },
    { icon: Palette, label: 'Дизайн приложения' },
  )

  return [
    ...items,
    {
      icon: LineChart,
      label: 'Аналитика',
      children: [
        { label: 'Установки' },
        { label: 'Заказы' },
        { label: 'Платежи' },
        { label: 'Платежи по точкам' },
        { label: 'Статистика рекомендаций' },
      ],
    },
    { icon: Megaphone, label: 'Контент' },
    {
      icon: ThumbsUp,
      label: 'Лояльность',
      children: [{ label: 'Сценарии' }, { label: 'Статус' }, { label: 'Бонусы' }],
    },
    { icon: MapPin, label: 'Точки и география', badge: '3/5' },
    {
      icon: Store,
      label: 'Магазин',
      children: [
        { label: 'Каталог' },
        { label: 'Настройки' },
        { label: 'Бейджи товаров' },
        { label: 'Сервис рекомендаций' },
        { label: 'Точки продаж' },
        { label: 'Загрузка фидов' },
      ],
    },
    { icon: Puzzle, label: 'Модули' },
    { icon: KeyRound, label: 'Вход и интеграции' },
    {
      icon: Package,
      label:
        projectType === 'miniapp'
          ? 'Публикация'
          : projectType === 'both'
            ? 'Публикация'
            : 'Публикация в сторах',
    },
    { icon: MessageSquareText, label: 'Отзывы' },
    { icon: Languages, label: 'Локализация' },
    { icon: Database, label: 'Миграции' },
  ]
}

const notices = [
  {
    title: 'Новый отзыв',
    text: 'Точка на Тверской: «Отличный раф, но долго ждали заказ».',
    time: 'Сегодня, 09:40',
  },
  {
    title: 'Новая заявка',
    text: 'Гость просит обратный звонок из приложения.',
    time: 'Вчера, 18:15',
  },
]

const projects = [
  { name: 'Север', kind: 'Ресторан' },
  { name: 'Восток', kind: 'Ресторан' },
]

export function Sidebar({
  progress,
  active,
  onHelp,
  onNavigate,
  onSupport,
  projectType = 'standalone',
  launchCompleted = false,
}: {
  progress: string
  active: string
  onHelp: () => void
  onNavigate: (section: string) => void
  onSupport: () => void
  projectType?: ProjectType
  launchCompleted?: boolean
}) {
  const [menu, setMenu] = useState<MenuName | null>(null)
  const [unread, setUnread] = useState(true)
  const [activeProject, setActiveProject] = useState(projects[0].name)
  const navItems = useMemo(
    () => buildNavItems(projectType, launchCompleted),
    [projectType, launchCompleted],
  )
  const activeParent = useMemo(
    () => navItems.find((item) => item.children?.some((child) => child.label === active))?.label,
    [active, navItems],
  )
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() =>
    activeParent ? { [activeParent]: true } : {},
  )
  const switcherRef = useRef<HTMLDivElement>(null)
  const bellRef = useRef<HTMLDivElement>(null)
  const profileRef = useRef<HTMLDivElement>(null)
  const currentProject = projects.find((project) => project.name === activeProject) ?? projects[0]

  useEffect(() => {
    if (!activeParent) return
    setOpenGroups((current) => (current[activeParent] ? current : { ...current, [activeParent]: true }))
  }, [activeParent])

  useEffect(() => {
    if (!menu) return
    function onDoc(event: MouseEvent) {
      const target = event.target as Node
      const holders = [switcherRef, bellRef, profileRef]
      if (holders.some((holder) => holder.current?.contains(target))) return
      setMenu(null)
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenu(null)
    }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [menu])

  function toggleMenu(name: MenuName) {
    setMenu((current) => (current === name ? null : name))
  }

  function toggleGroup(label: string) {
    setOpenGroups((current) => ({ ...current, [label]: !current[label] }))
  }

  return (
    <aside className="fixed inset-y-0 left-0 z-30 flex w-[280px] flex-col border-r border-gray-200 bg-white">
      <div className="px-4 pt-5">
        <div className="flex items-center gap-2 px-2 pb-4">
          <span className="flex size-8 items-center justify-center rounded-lg bg-[#8c8c9b] text-sm font-semibold text-white">
            B
          </span>
          <span className="text-sm font-semibold tracking-tight text-gray-900">BrandApp</span>
        </div>

        <div ref={switcherRef} className="relative z-40">
          <button
            type="button"
            className="flex w-full cursor-pointer items-center gap-3 rounded-lg border border-gray-200 bg-white p-2 text-left shadow-xs transition hover:bg-gray-50"
            aria-expanded={menu === 'switcher'}
            onClick={() => toggleMenu('switcher')}
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#8f8fb5] text-white">
              <Coffee className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold text-gray-900">{currentProject.name}</span>
              <span className="block truncate text-xs text-gray-500">{currentProject.kind}</span>
            </span>
            <ChevronDown className="size-4 shrink-0 text-gray-400" />
          </button>
          {menu === 'switcher' && (
            <div className="absolute top-full right-0 left-0 z-40 mt-2 overflow-hidden rounded-lg border border-gray-200 bg-white py-1 shadow-lg">
              {projects.map((project) => {
                const selected = project.name === activeProject
                return (
                  <button
                    key={project.name}
                    type="button"
                    className="flex w-full cursor-pointer items-center gap-3 px-3 py-2 text-left hover:bg-gray-50"
                    onClick={() => {
                      setActiveProject(project.name)
                      setMenu(null)
                    }}
                  >
                    <span className="flex size-8 items-center justify-center rounded-md bg-[#8f8fb5] text-white">
                      <Coffee className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-gray-900">{project.name}</span>
                      <span className="block text-xs text-gray-500">
                        {selected ? 'Текущий проект' : project.kind}
                      </span>
                    </span>
                    {selected && <Check className="size-4 text-green-600" />}
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>

      <nav className="sidebar-scroll mt-4 min-h-0 flex-1 space-y-1 px-4 pb-4" aria-label="Разделы кабинета">
        {navItems.map((item) => {
          const Icon = item.icon
          const badge = item.badge === 'progress' ? progress : item.badge
          const hasChildren = Boolean(item.children?.length)
          const open = Boolean(openGroups[item.label])
          const childActive = Boolean(item.children?.some((child) => child.label === active))
          const current = item.label === active
          const highlight = current || (hasChildren && childActive)

          return (
            <div key={item.label}>
              {item.label === 'Дашборд' && !launchCompleted && <div className="my-4 h-px bg-gray-200" />}
              <button
                type="button"
                className={cx(
                  'flex w-full cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition',
                  current
                    ? 'bg-gray-100 font-semibold text-gray-900'
                    : highlight
                      ? 'font-semibold text-gray-900 hover:bg-gray-50'
                      : 'font-medium text-gray-700 hover:bg-gray-50',
                )}
                aria-current={current ? 'page' : undefined}
                aria-expanded={hasChildren ? open : undefined}
                onClick={() => {
                  if (hasChildren) {
                    toggleGroup(item.label)
                    return
                  }
                  if (!current) onNavigate(item.label)
                }}
              >
                <Icon className={cx('size-5 shrink-0', highlight ? 'text-gray-900' : 'text-gray-500')} />
                <span className="min-w-0 flex-1 truncate whitespace-nowrap">{item.label}</span>
                {badge && (
                  <span
                    className={cx(
                      'shrink-0 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap',
                      current ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-700',
                    )}
                  >
                    {badge}
                  </span>
                )}
                {hasChildren && (
                  <ChevronDown
                    className={cx(
                      'size-4 shrink-0 text-gray-400 transition',
                      open && 'rotate-180',
                    )}
                  />
                )}
              </button>

              {hasChildren && open && (
                <div className="mt-1 space-y-0.5 pl-8">
                  {item.children!.map((child) => {
                    const selected = child.label === active
                    return (
                      <button
                        key={child.label}
                        type="button"
                        className={cx(
                          'flex w-full cursor-pointer items-center rounded-md px-3 py-1.5 text-left text-sm transition',
                          selected
                            ? 'bg-gray-100 font-semibold text-gray-900'
                            : 'font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900',
                        )}
                        aria-current={selected ? 'page' : undefined}
                        onClick={() => {
                          if (!selected) onNavigate(child.label)
                        }}
                      >
                        <span className="min-w-0 flex-1 truncate whitespace-nowrap">{child.label}</span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </nav>

      <div className="border-t border-gray-200 p-4">
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
          <p className="text-sm font-semibold text-gray-900">Нужна помощь?</p>
          <p className="mt-1 text-sm leading-5 text-gray-600">
            Если возникли вопросы или заметили ошибку
          </p>
          <div className="mt-3">
            <Button variant="secondary" onClick={onHelp}>
              Написать нам
            </Button>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-1">
          <div ref={profileRef} className="relative min-w-0 flex-1">
            <button
              type="button"
              className="flex w-full cursor-pointer items-center gap-2 rounded-lg p-1.5 text-left hover:bg-gray-50"
              aria-expanded={menu === 'profile'}
              onClick={() => toggleMenu('profile')}
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-teal-700 text-sm font-semibold text-white">
                АС
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold whitespace-nowrap text-gray-900">Анна Смирнова</span>
                <span className="block truncate text-xs whitespace-nowrap text-gray-500">Администратор</span>
              </span>
            </button>
            {menu === 'profile' && (
              <div className="absolute bottom-full left-0 z-40 mb-2 w-64 overflow-hidden rounded-xl border border-gray-200 bg-white py-1 shadow-lg">
                <div className="px-3 py-2">
                  <p className="text-sm font-semibold text-gray-900">Анна Смирнова</p>
                  <p className="text-xs text-gray-500">Администратор</p>
                </div>
                <div className="my-1 h-px bg-gray-200" />
                <button
                  type="button"
                  className="flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-left text-sm font-medium text-gray-700 hover:bg-gray-50"
                  onClick={() => {
                    setMenu(null)
                    onSupport()
                  }}
                >
                  <Headset className="size-4 text-gray-500" />
                  Написать в поддержку
                </button>
              </div>
            )}
          </div>

          <div ref={bellRef} className="relative">
            <button
              type="button"
              className="relative cursor-pointer rounded-lg p-2 text-gray-500 hover:bg-gray-50 hover:text-gray-700"
              aria-label={unread ? 'Уведомления, есть непрочитанные' : 'Уведомления'}
              aria-expanded={menu === 'bell'}
              onClick={() => toggleMenu('bell')}
            >
              <Bell className="size-5" />
              {unread && <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-red-500 ring-2 ring-white" />}
            </button>
            {menu === 'bell' && (
              <div className="absolute right-0 bottom-full z-40 mb-2 w-60 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">
                <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
                  <p className="text-sm font-semibold text-gray-900">Уведомления</p>
                  {unread && (
                    <button
                      type="button"
                      className="cursor-pointer text-sm font-semibold text-gray-900"
                      onClick={() => setUnread(false)}
                    >
                      Прочитано
                    </button>
                  )}
                </div>
                <ul>
                  {notices.map((notice) => (
                    <li key={notice.title} className="flex gap-2.5 border-b border-gray-100 px-4 py-3 last:border-b-0">
                      <span
                        className={cx('mt-1.5 size-1.5 shrink-0 rounded-full', unread ? 'bg-red-500' : 'bg-transparent')}
                      />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{notice.title}</p>
                        <p className="mt-0.5 text-sm text-gray-600">{notice.text}</p>
                        <p className="mt-1 text-xs text-gray-500">{notice.time}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  )
}
