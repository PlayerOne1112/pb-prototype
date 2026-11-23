import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import {
  ChevronDown,
  Ellipsis,
  GripVertical,
  ImageIcon,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Settings2,
  Upload,
  X,
} from 'lucide-react'
import { FieldLabel, fieldClass } from './builder/controls'
import { Button, Select, cx } from './ui'

interface Category {
  id: string
  name: string
}

interface Product {
  id: string
  categoryId: string
  name: string
  volume: string
  modifiers: number
  price: number
  visible: boolean
  description: string
  photo?: string
}

const storefronts = [
  { id: 'main-msk', label: 'Основное меню (Москва)' },
  { id: 'test', label: 'Тест витрина' },
]

const initialCategories: Category[] = [
  { id: 'coffee', name: 'Кофе' },
  { id: 'seasonal', name: 'Сезонные напитки' },
  { id: 'dessert', name: 'Десерты' },
  { id: 'breakfast', name: 'Завтраки' },
  { id: 'tea', name: 'Чай и матча' },
]

const initialProducts: Product[] = [
  {
    id: 'p1',
    categoryId: 'seasonal',
    name: 'Лимонад Слива-Османтус',
    volume: '550 мл',
    modifiers: 3,
    price: 450,
    visible: true,
    description: 'Домашний лимонад со сливой, османтусом и льдом.',
    photo: 'plum',
  },
  {
    id: 'p2',
    categoryId: 'seasonal',
    name: 'Раф облепиха',
    volume: '300 мл',
    modifiers: 2,
    price: 390,
    visible: true,
    description: 'Нежный раф с облепиховым пюре и ванилью.',
    photo: 'sea',
  },
  {
    id: 'p3',
    categoryId: 'seasonal',
    name: 'Какао с солёной карамелью',
    volume: '350 мл',
    modifiers: 1,
    price: 370,
    visible: false,
    description: 'Горячий какао с солёной карамелью и вспененным молоком.',
    photo: 'cocoa',
  },
  {
    id: 'p4',
    categoryId: 'seasonal',
    name: 'Сидр груша-имбирь',
    volume: '400 мл',
    modifiers: 0,
    price: 420,
    visible: false,
    description: 'Безалкогольный сидр с грушей и свежим имбирём.',
  },
  {
    id: 'p5',
    categoryId: 'seasonal',
    name: 'Матча айс с манго',
    volume: '450 мл',
    modifiers: 2,
    price: 480,
    visible: true,
    description: 'Холодная матча с манговым пюре.',
    photo: 'matcha',
  },
  {
    id: 'p6',
    categoryId: 'coffee',
    name: 'Капучино',
    volume: '300 мл',
    modifiers: 4,
    price: 320,
    visible: true,
    description: 'Классический капучино на зерне сезона.',
    photo: 'cappuccino',
  },
  {
    id: 'p7',
    categoryId: 'coffee',
    name: 'Флэт уайт',
    volume: '250 мл',
    modifiers: 3,
    price: 340,
    visible: true,
    description: 'Двойной эспрессо с бархатной молочной пеной.',
    photo: 'flat',
  },
  {
    id: 'p8',
    categoryId: 'dessert',
    name: 'Чизкейк ванильный',
    volume: '120 г',
    modifiers: 1,
    price: 390,
    visible: true,
    description: 'Классический чизкейк с ванильной нотой.',
    photo: 'cake',
  },
  {
    id: 'p9',
    categoryId: 'breakfast',
    name: 'Сырники со сметаной',
    volume: '180 г',
    modifiers: 2,
    price: 410,
    visible: true,
    description: 'Тёплые сырники с домашней сметаной.',
    photo: 'syrniki',
  },
  {
    id: 'p10',
    categoryId: 'tea',
    name: 'Гречишный чай',
    volume: '400 мл',
    modifiers: 0,
    price: 280,
    visible: true,
    description: 'Тёплый гречишный чай без добавок.',
  },
]

const photoTone: Record<string, string> = {
  plum: 'bg-[#c4a484]',
  sea: 'bg-[#e8a05c]',
  cocoa: 'bg-[#6b4f3a]',
  matcha: 'bg-[#7d9b76]',
  cappuccino: 'bg-[#b08968]',
  flat: 'bg-[#a07855]',
  cake: 'bg-[#e8d5b7]',
  syrniki: 'bg-[#d4a574]',
}

function moveItem<T extends { id: string }>(items: T[], fromId: string, toId: string) {
  const from = items.findIndex((item) => item.id === fromId)
  const to = items.findIndex((item) => item.id === toId)
  if (from < 0 || to < 0 || from === to) return items
  const next = [...items]
  const [item] = next.splice(from, 1)
  next.splice(to, 0, item)
  return next
}

function formatPrice(value: number) {
  return `${value.toLocaleString('ru-RU')} ₽`
}

function modifierWord(count: number) {
  const mod = count % 100
  if (mod > 10 && mod < 20) return 'модификаторов'
  const last = count % 10
  if (last === 1) return 'модификатор'
  if (last >= 2 && last <= 4) return 'модификатора'
  return 'модификаторов'
}

export function Catalog({ onNotify }: { onNotify: (text: string) => void }) {
  const [storefront, setStorefront] = useState(storefronts[0].id)
  const [storefrontOpen, setStorefrontOpen] = useState(false)
  const [categories, setCategories] = useState(initialCategories)
  const [products, setProducts] = useState(initialProducts)
  const [activeCategoryId, setActiveCategoryId] = useState('seasonal')
  const [query, setQuery] = useState('')
  const [categoryMenu, setCategoryMenu] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [draft, setDraft] = useState<Product | null>(null)
  const storefrontRef = useRef<HTMLDivElement>(null)
  const categoryMenuRef = useRef<HTMLDivElement>(null)

  const activeCategory = categories.find((category) => category.id === activeCategoryId) ?? categories[0]
  const counts = useMemo(() => {
    const map: Record<string, number> = {}
    for (const category of categories) map[category.id] = 0
    for (const product of products) map[product.categoryId] = (map[product.categoryId] ?? 0) + 1
    return map
  }, [categories, products])

  const categoryProducts = products.filter((product) => product.categoryId === activeCategory.id)
  const visibleProducts = categoryProducts.filter((product) => {
    const needle = query.trim().toLowerCase()
    if (!needle) return true
    return product.name.toLowerCase().includes(needle) || product.volume.toLowerCase().includes(needle)
  })

  useEffect(() => {
    if (!storefrontOpen && !categoryMenu) return
    function onDoc(event: MouseEvent) {
      const target = event.target as Node
      if (storefrontOpen && storefrontRef.current && !storefrontRef.current.contains(target)) {
        setStorefrontOpen(false)
      }
      if (categoryMenu && categoryMenuRef.current && !categoryMenuRef.current.contains(target)) {
        setCategoryMenu(null)
      }
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setStorefrontOpen(false)
        setCategoryMenu(null)
        if (editingId) closeDrawer()
      }
    }
    document.addEventListener('mousedown', onDoc)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      window.removeEventListener('keydown', onKey)
    }
  }, [storefrontOpen, categoryMenu, editingId])

  function openDrawer(product: Product) {
    setEditingId(product.id)
    setDraft({ ...product })
  }

  function closeDrawer() {
    setEditingId(null)
    setDraft(null)
  }

  function saveDraft() {
    if (!draft) return
    setProducts((list) => list.map((product) => (product.id === draft.id ? draft : product)))
    closeDrawer()
    onNotify('Позиция сохранена')
  }

  function toggleVisible(id: string) {
    setProducts((list) =>
      list.map((product) => (product.id === id ? { ...product, visible: !product.visible } : product)),
    )
  }

  function addCategory() {
    const id = `cat-${Date.now()}`
    const name = 'Новая категория'
    setCategories((list) => [...list, { id, name }])
    setActiveCategoryId(id)
    onNotify('Категория добавлена')
  }

  function addProduct() {
    const id = `p-${Date.now()}`
    const product: Product = {
      id,
      categoryId: activeCategory.id,
      name: 'Новая позиция',
      volume: '300 мл',
      modifiers: 0,
      price: 0,
      visible: true,
      description: '',
    }
    setProducts((list) => [...list, product])
    openDrawer(product)
  }

  const currentStorefront = storefronts.find((item) => item.id === storefront) ?? storefronts[0]

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 p-8">
      <header className="flex flex-col gap-5">
        <div className="flex min-h-10 items-center">
          <p className="text-sm text-gray-500">
            <span>Север</span>
            <span className="px-1.5 text-gray-300">/</span>
            <span className="font-medium text-gray-700">Каталог</span>
          </p>
        </div>

        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="min-w-0 max-w-2xl">
            <h1 className="text-3xl font-semibold tracking-tight text-gray-900">Каталог</h1>
          </div>

          <div className="ml-auto flex flex-wrap items-start justify-end gap-2 pb-5">
            <Button
              variant="secondary"
              onClick={() => onNotify('Откроются настройки модификаторов')}
            >
              <Settings2 className="size-3.5" />
              Настройки модификаторов
            </Button>
            <span className="relative inline-flex">
              <Button
                variant="secondary"
                onClick={() => onNotify('Синхронизация с кассой запущена')}
              >
                <RefreshCw className="size-3.5" />
                Синхронизация (XML/iiko)
              </Button>
              <span className="pointer-events-none absolute top-[calc(100%+6px)] right-0 text-xs whitespace-nowrap text-gray-500">
                Обновлено 10 мин назад
              </span>
            </span>
          </div>
        </div>
      </header>

      <div className="flex flex-col gap-4">
        <div ref={storefrontRef} className="relative self-start">
          <button
            type="button"
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-xs hover:bg-gray-50"
            aria-expanded={storefrontOpen}
            onClick={() => setStorefrontOpen((open) => !open)}
          >
            {currentStorefront.label}
            <ChevronDown className="size-4 text-gray-400" />
          </button>
          {storefrontOpen && (
            <div className="absolute top-full left-0 z-20 mt-2 min-w-[260px] overflow-hidden rounded-lg border border-gray-200 bg-white py-1 shadow-lg">
              {storefronts.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={cx(
                    'flex w-full cursor-pointer px-3 py-2 text-left text-sm hover:bg-gray-50',
                    item.id === storefront ? 'font-semibold text-gray-900' : 'font-medium text-gray-700',
                  )}
                  onClick={() => {
                    setStorefront(item.id)
                    setStorefrontOpen(false)
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex min-h-[640px] items-start gap-6">
          <aside className="w-[300px] shrink-0 rounded-xl border border-gray-200 bg-white shadow-xs">
            <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
              <h2 className="text-sm font-semibold text-gray-900">Категории</h2>
              <button
                type="button"
                className="flex size-8 cursor-pointer items-center justify-center rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-800"
                aria-label="Добавить категорию"
                onClick={addCategory}
              >
                <Plus className="size-4" />
              </button>
            </div>
            <div className="p-2">
              <CategoryList
                categories={categories}
                counts={counts}
                activeId={activeCategory.id}
                menuId={categoryMenu}
                menuRef={categoryMenuRef}
                onSelect={setActiveCategoryId}
                onReorder={(fromId, toId) => setCategories((list) => moveItem(list, fromId, toId))}
                onMenu={(id) => setCategoryMenu((current) => (current === id ? null : id))}
                onHide={(id) => {
                  setCategoryMenu(null)
                  onNotify(`Категория «${categories.find((item) => item.id === id)?.name}» скрыта в приложении`)
                }}
                onRename={(id) => {
                  setCategoryMenu(null)
                  onNotify(`Переименование «${categories.find((item) => item.id === id)?.name}»`)
                }}
                onDelete={(id) => {
                  setCategoryMenu(null)
                  if (categories.length <= 1) {
                    onNotify('Нужна хотя бы одна категория')
                    return
                  }
                  const next = categories.filter((item) => item.id !== id)
                  setCategories(next)
                  setProducts((list) => list.filter((product) => product.categoryId !== id))
                  if (activeCategoryId === id) setActiveCategoryId(next[0].id)
                  onNotify('Категория удалена')
                }}
              />
            </div>
          </aside>

          <section className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-white shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-5 py-4">
              <h2 className="text-base font-semibold text-gray-900">{activeCategory.name}</h2>
              <div className="flex flex-wrap items-center gap-2">
                <label className="relative w-full max-w-xs sm:w-56">
                  <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-gray-400" />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Поиск по категории..."
                    className="h-9 w-full rounded-lg border border-gray-300 bg-white pr-3 pl-9 text-sm text-gray-900 shadow-xs outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-100"
                  />
                </label>
                <Button variant="dark" onClick={addProduct}>
                  <Plus className="size-3.5" />
                  Добавить позицию
                </Button>
              </div>
            </div>

            <ul className="divide-y divide-gray-100">
              {visibleProducts.length === 0 && (
                <li className="px-5 py-10 text-center text-sm text-gray-500">В этой категории пока нет позиций</li>
              )}
              <ProductList
                products={visibleProducts}
                onOpen={openDrawer}
                onToggle={toggleVisible}
                onReorder={(fromId, toId) => {
                  const moved = moveItem(categoryProducts, fromId, toId)
                  setProducts((list) => {
                    const rest = list.filter((item) => item.categoryId !== activeCategory.id)
                    return [...rest, ...moved]
                  })
                }}
              />
            </ul>
          </section>
        </div>
      </div>

      {draft && (
        <ProductDrawer
          draft={draft}
          categories={categories}
          onChange={setDraft}
          onClose={closeDrawer}
          onSave={saveDraft}
          onBindModifiers={() => onNotify('Откроется привязка модификаторов')}
        />
      )}
    </div>
  )
}

function CategoryList({
  categories,
  counts,
  activeId,
  menuId,
  menuRef,
  onSelect,
  onReorder,
  onMenu,
  onHide,
  onRename,
  onDelete,
}: {
  categories: Category[]
  counts: Record<string, number>
  activeId: string
  menuId: string | null
  menuRef: RefObject<HTMLDivElement | null>
  onSelect: (id: string) => void
  onReorder: (fromId: string, toId: string) => void
  onMenu: (id: string) => void
  onHide: (id: string) => void
  onRename: (id: string) => void
  onDelete: (id: string) => void
}) {
  const [dragId, setDragId] = useState<string | null>(null)
  const [overId, setOverId] = useState<string | null>(null)

  function finish() {
    setDragId(null)
    setOverId(null)
  }

  return (
    <ul className="space-y-0.5">
      {categories.map((category) => {
        const active = category.id === activeId
        const over = overId === category.id && dragId !== null && dragId !== category.id
        return (
          <li
            key={category.id}
            className={cx(
              'group relative flex items-center gap-0.5 rounded-lg',
              active ? 'bg-gray-100' : 'hover:bg-gray-50',
              over && 'shadow-[inset_0_2px_0_0_#111827]',
            )}
            onDragOver={(event) => {
              if (!dragId) return
              event.preventDefault()
              event.dataTransfer.dropEffect = 'move'
              setOverId(category.id)
            }}
            onDrop={(event) => {
              event.preventDefault()
              const fromId = event.dataTransfer.getData('text/plain') || dragId
              if (fromId && fromId !== category.id) onReorder(fromId, category.id)
              finish()
            }}
          >
            <span
              draggable
              role="button"
              tabIndex={0}
              aria-label={`Переместить ${category.name}`}
              className="flex size-8 shrink-0 cursor-grab items-center justify-center text-gray-300 opacity-0 transition group-hover:opacity-100 active:cursor-grabbing"
              onDragStart={(event) => {
                event.dataTransfer.setData('text/plain', category.id)
                event.dataTransfer.effectAllowed = 'move'
                setDragId(category.id)
              }}
              onDragEnd={finish}
            >
              <GripVertical className="size-4" />
            </span>
            <button
              type="button"
              className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 py-2 pr-1 text-left"
              onClick={() => onSelect(category.id)}
            >
              <span
                className={cx(
                  'min-w-0 flex-1 truncate text-sm',
                  active ? 'font-semibold text-gray-900' : 'font-medium text-gray-700',
                )}
              >
                {category.name}
              </span>
              <span
                className={cx(
                  'shrink-0 rounded-full px-2 py-0.5 text-xs font-medium',
                  active ? 'bg-white text-gray-700' : 'bg-gray-100 text-gray-600',
                )}
              >
                {counts[category.id] ?? 0}
              </span>
            </button>
            <div className="relative" ref={menuId === category.id ? menuRef : undefined}>
              <button
                type="button"
                className="mr-1 flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-gray-400 opacity-0 hover:bg-white hover:text-gray-700 group-hover:opacity-100"
                aria-label={`Действия: ${category.name}`}
                aria-expanded={menuId === category.id}
                onClick={() => onMenu(category.id)}
              >
                <Ellipsis className="size-4" />
              </button>
              {menuId === category.id && (
                <div className="absolute top-full right-0 z-20 mt-1 w-44 overflow-hidden rounded-lg border border-gray-200 bg-white py-1 shadow-lg">
                  <button
                    type="button"
                    className="flex w-full cursor-pointer px-3 py-2 text-left text-sm font-medium text-gray-700 hover:bg-gray-50"
                    onClick={() => onHide(category.id)}
                  >
                    Скрыть
                  </button>
                  <button
                    type="button"
                    className="flex w-full cursor-pointer px-3 py-2 text-left text-sm font-medium text-gray-700 hover:bg-gray-50"
                    onClick={() => onRename(category.id)}
                  >
                    Переименовать
                  </button>
                  <button
                    type="button"
                    className="flex w-full cursor-pointer px-3 py-2 text-left text-sm font-medium text-red-600 hover:bg-gray-50"
                    onClick={() => onDelete(category.id)}
                  >
                    Удалить
                  </button>
                </div>
              )}
            </div>
          </li>
        )
      })}
    </ul>
  )
}

function ProductList({
  products,
  onOpen,
  onToggle,
  onReorder,
}: {
  products: Product[]
  onOpen: (product: Product) => void
  onToggle: (id: string) => void
  onReorder: (fromId: string, toId: string) => void
}) {
  const [dragId, setDragId] = useState<string | null>(null)
  const [overId, setOverId] = useState<string | null>(null)

  function finish() {
    setDragId(null)
    setOverId(null)
  }

  return (
    <>
      {products.map((product) => {
        const over = overId === product.id && dragId !== null && dragId !== product.id
        return (
          <li
            key={product.id}
            className={cx(
              'group flex cursor-pointer items-center gap-3 px-3 py-3 transition hover:bg-gray-50',
              over && 'shadow-[inset_0_2px_0_0_#111827]',
            )}
            onDragOver={(event) => {
              if (!dragId) return
              event.preventDefault()
              event.dataTransfer.dropEffect = 'move'
              setOverId(product.id)
            }}
            onDrop={(event) => {
              event.preventDefault()
              const fromId = event.dataTransfer.getData('text/plain') || dragId
              if (fromId && fromId !== product.id) onReorder(fromId, product.id)
              finish()
            }}
          >
            <span
              draggable
              role="button"
              tabIndex={0}
              aria-label={`Переместить ${product.name}`}
              className="flex size-8 shrink-0 cursor-grab items-center justify-center text-gray-300 opacity-0 transition group-hover:opacity-100 active:cursor-grabbing"
              onClick={(event) => event.stopPropagation()}
              onDragStart={(event) => {
                event.dataTransfer.setData('text/plain', product.id)
                event.dataTransfer.effectAllowed = 'move'
                setDragId(product.id)
              }}
              onDragEnd={finish}
            >
              <GripVertical className="size-4" />
            </span>

            <button
              type="button"
              className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left"
              onClick={() => onOpen(product)}
            >
              <ProductThumb photo={product.photo} name={product.name} />
              <span className={cx('min-w-0 flex-1', !product.visible && 'opacity-50')}>
                <span className="block truncate text-sm font-medium text-gray-900">{product.name}</span>
                <span className="mt-0.5 block truncate text-sm text-gray-500">
                  {product.volume}
                  {product.modifiers > 0 ? ` • ${product.modifiers} ${modifierWord(product.modifiers)}` : ''}
                </span>
              </span>
              <span className="w-16 shrink-0 text-right text-sm font-semibold tabular-nums text-gray-900">
                {formatPrice(product.price)}
              </span>
            </button>

            <VisibilitySwitch checked={product.visible} onChange={() => onToggle(product.id)} />

            <button
              type="button"
              className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-gray-400 hover:bg-white hover:text-gray-700"
              aria-label={`Редактировать ${product.name}`}
              onClick={() => onOpen(product)}
            >
              <Pencil className="size-4" />
            </button>
          </li>
        )
      })}
    </>
  )
}

function ProductThumb({ photo, name }: { photo?: string; name: string }) {
  if (!photo) {
    return (
      <span className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-gray-50 text-gray-400">
        <ImageIcon className="size-5" />
      </span>
    )
  }
  return (
    <span
      className={cx('flex size-12 shrink-0 items-center justify-center rounded-lg text-xs font-semibold text-white/90', photoTone[photo] ?? 'bg-gray-300')}
      aria-hidden
      title={name}
    />
  )
}

function VisibilitySwitch({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={(event) => {
        event.stopPropagation()
        onChange()
      }}
      className="inline-flex shrink-0 cursor-pointer items-center gap-2 text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gray-100"
    >
      <span
        className={cx(
          'w-[5.5rem] text-right text-sm font-medium whitespace-nowrap',
          checked ? 'text-gray-700' : 'text-gray-600',
        )}
      >
        {checked ? 'В наличии' : 'Скрыто'}
      </span>
      <span
        className={cx(
          'relative h-5 w-9 shrink-0 rounded-full ring-1 ring-inset transition-colors',
          checked ? 'bg-gray-900 ring-gray-900' : 'bg-gray-300 ring-gray-400',
        )}
      >
        <span
          className={cx(
            'absolute top-0.5 left-0.5 size-4 rounded-full bg-white shadow-sm transition-transform',
            checked ? 'translate-x-4' : 'translate-x-0',
          )}
        />
      </span>
    </button>
  )
}

function ProductDrawer({
  draft,
  categories,
  onChange,
  onClose,
  onSave,
  onBindModifiers,
}: {
  draft: Product
  categories: Category[]
  onChange: (product: Product) => void
  onClose: () => void
  onSave: () => void
  onBindModifiers: () => void
}) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-gray-900/50" onClick={onClose} />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-drawer-title"
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-xl"
      >
        <div className="flex items-start justify-between border-b border-gray-200 px-5 py-4">
          <h2 id="product-drawer-title" className="text-lg font-semibold text-gray-900">
            Редактирование позиции
          </h2>
          <button
            type="button"
            className="cursor-pointer rounded-lg p-2 text-gray-400 hover:bg-gray-50 hover:text-gray-600"
            aria-label="Закрыть"
            onClick={onClose}
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-5 py-5">
          <button
            type="button"
            className="flex aspect-square w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 bg-gray-50 text-gray-500 transition hover:border-gray-400 hover:bg-gray-100"
            onClick={() => undefined}
          >
            {draft.photo ? (
              <span className={cx('size-full rounded-xl', photoTone[draft.photo] ?? 'bg-gray-300')} />
            ) : (
              <>
                <Upload className="size-6" />
                <span className="text-sm font-medium">Перетащите фото сюда</span>
                <span className="text-xs text-gray-400">JPG или PNG, до 5 МБ</span>
              </>
            )}
          </button>

          <div className="space-y-4">
            <label className="block">
              <FieldLabel>Название</FieldLabel>
              <input
                className={fieldClass}
                value={draft.name}
                onChange={(event) => onChange({ ...draft, name: event.target.value })}
              />
            </label>
            <label className="block">
              <FieldLabel>Категория</FieldLabel>
              <Select
                value={draft.categoryId}
                onChange={(event) => onChange({ ...draft, categoryId: event.target.value })}
              >
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </Select>
            </label>
            <label className="block">
              <FieldLabel>Цена (₽)</FieldLabel>
              <input
                type="number"
                min={0}
                className={fieldClass}
                value={draft.price}
                onChange={(event) => onChange({ ...draft, price: Number(event.target.value) || 0 })}
              />
            </label>
          </div>

          <div className="space-y-4">
            <label className="block">
              <FieldLabel>Описание для приложения</FieldLabel>
              <textarea
                rows={4}
                className={cx(fieldClass, 'resize-none')}
                value={draft.description}
                onChange={(event) => onChange({ ...draft, description: event.target.value })}
              />
            </label>
            <label className="block">
              <FieldLabel>Объём / вес</FieldLabel>
              <input
                className={fieldClass}
                value={draft.volume}
                onChange={(event) => onChange({ ...draft, volume: event.target.value })}
              />
            </label>
            <Button variant="secondary" className="w-full" onClick={onBindModifiers}>
              <Plus className="size-3.5" />
              Привязать модификаторы
            </Button>
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-gray-200 px-5 py-4">
          <Button variant="secondary" onClick={onClose}>
            Отмена
          </Button>
          <Button variant="dark" onClick={onSave}>
            Сохранить
          </Button>
        </div>
      </aside>
    </div>
  )
}
