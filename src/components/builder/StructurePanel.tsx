import { useState } from 'react'
import { AppWindow, Eye, EyeOff, GripVertical, Image, LayoutGrid, Menu, Palette, Plus, Settings2, Smartphone, Store } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Block, BlockKind, BuilderState, EditorSection, MenuItem, Platform } from '../../builder/model'
import { blockMeta, libraryOrder } from '../../builder/model'
import { Button, cx } from '../ui'
import { blockIcons, menuIcons } from './icons'

const appSections: { id: EditorSection; label: string; icon: LucideIcon }[] = [
  { id: 'home', label: 'Стартовый экран', icon: Smartphone },
  { id: 'navigation', label: 'Навигация', icon: Menu },
  { id: 'catalog', label: 'Каталог', icon: LayoutGrid },
  { id: 'splash', label: 'Экран загрузки', icon: Image },
  { id: 'icon', label: 'Иконка', icon: AppWindow },
]

interface RowModel {
  id: string
  label: string
  hint?: string
  hidden: boolean
  fixed?: boolean
  icon: LucideIcon
}

export function StructurePanel({
  state,
  onSection,
  onSelectBlock,
  onToggleBlock,
  onReorderBlocks,
  onAddBlock,
  onSelectMenu,
  onToggleMenu,
  onReorderMenu,
}: {
  state: BuilderState
  onSection: (section: EditorSection) => void
  onSelectBlock: (id: string) => void
  onToggleBlock: (id: string) => void
  onReorderBlocks: (fromId: string, toId: string) => void
  onAddBlock: (kind: BlockKind) => void
  onSelectMenu: (scope: 'tabs' | 'drawer', id: string) => void
  onToggleMenu: (scope: 'tabs' | 'drawer', id: string) => void
  onReorderMenu: (scope: 'tabs' | 'drawer', fromId: string, toId: string) => void
}) {
  const [library, setLibrary] = useState(false)
  const blockId = state.section === 'home' && state.selection?.scope === 'block' ? state.selection.id : null
  const tabId = state.section === 'navigation' && state.selection?.scope === 'tabs' ? state.selection.id : null
  const drawerId = state.section === 'navigation' && state.selection?.scope === 'drawer' ? state.selection.id : null

  return (
    <aside className="flex w-[340px] shrink-0 flex-col border-r border-gray-200 bg-white">
      <div className="min-h-0 flex-1 overflow-y-auto px-2 py-3">
        <NavButton icon={Palette} label="Цвета и тема" selected={state.section === 'palette'} onClick={() => onSection('palette')} />
        <p className="px-2.5 pt-4 pb-1 text-xs font-semibold tracking-wide text-gray-400 uppercase">Приложение</p>
        {appSections.map((section) => (
          <NavButton
            key={section.id}
            icon={section.icon}
            label={section.label}
            selected={state.section === section.id}
            onClick={() => onSection(section.id)}
          />
        ))}
        <div className="flex items-center gap-2 rounded-md px-2.5 py-2 text-sm text-gray-400">
          <Store className="size-4 shrink-0" />
          <span className="min-w-0 flex-1 font-medium">Магазин</span>
          <span className="shrink-0 text-xs">В разработке</span>
        </div>

        {state.section === 'home' && (
          <div className="mt-3 border-t border-gray-200 pt-3">
            <p className="px-2.5 pb-1 text-xs font-semibold tracking-wide text-gray-400 uppercase">Блоки</p>
            <Rows
              rows={state.blocks.map((block) => blockRow(block, state.platform))}
              selectedId={blockId}
              onSelect={onSelectBlock}
              onToggle={onToggleBlock}
              onDrop={onReorderBlocks}
            />
          </div>
        )}

        {state.section === 'navigation' && (
          <div className="mt-3 space-y-3 border-t border-gray-200 pt-3">
            <div>
              <p className="px-2.5 pb-1 text-xs font-semibold tracking-wide text-gray-400 uppercase">Нижнее меню</p>
              <Rows
                rows={state.tabs.map(menuRow)}
                selectedId={tabId}
                onSelect={(id) => onSelectMenu('tabs', id)}
                onToggle={(id) => onToggleMenu('tabs', id)}
                onDrop={(fromId, toId) => onReorderMenu('tabs', fromId, toId)}
              />
            </div>
            <div>
              <p className="px-2.5 pb-1 text-xs font-semibold tracking-wide text-gray-400 uppercase">Боковое меню</p>
              <Rows
                rows={state.drawer.map(menuRow)}
                selectedId={drawerId}
                onSelect={(id) => onSelectMenu('drawer', id)}
                onToggle={(id) => onToggleMenu('drawer', id)}
                onDrop={(fromId, toId) => onReorderMenu('drawer', fromId, toId)}
              />
            </div>
          </div>
        )}
      </div>

      {state.section === 'home' && (
        <div className="shrink-0 border-t border-gray-200 p-3">
          {library && (
            <div className="mb-2 max-h-64 overflow-y-auto rounded-lg border border-gray-200 p-1">
              {libraryOrder.map((kind) => {
                const meta = blockMeta[kind]
                const Icon = blockIcons[kind]
                const used = state.blocks.some((block) => block.kind === kind)
                return (
                  <button
                    key={kind}
                    type="button"
                    disabled={used}
                    className="flex w-full cursor-pointer items-start gap-3 rounded-lg px-2 py-2 text-left hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                    onClick={() => {
                      onAddBlock(kind)
                      setLibrary(false)
                    }}
                  >
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-gray-100 text-gray-700">
                      <Icon className="size-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium text-gray-900">{meta.label}</span>
                      <span className="block text-xs text-gray-500">{used ? 'Уже на экране' : meta.description}</span>
                    </span>
                  </button>
                )
              })}
            </div>
          )}
          <Button variant="secondary" className="w-full" aria-expanded={library} onClick={() => setLibrary((open) => !open)}>
            <Plus className="size-3.5" />
            Добавить блок
          </Button>
        </div>
      )}
    </aside>
  )
}

function NavButton({
  icon: Icon,
  label,
  selected,
  onClick,
}: {
  icon: LucideIcon
  label: string
  selected: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      aria-current={selected ? 'page' : undefined}
      className={cx(
        'flex w-full cursor-pointer items-center gap-2 rounded-md px-2.5 py-2 text-left text-sm',
        selected ? 'bg-gray-100 font-semibold text-gray-900' : 'font-medium text-gray-700 hover:bg-gray-50',
      )}
      onClick={onClick}
    >
      <Icon className={cx('size-4 shrink-0', selected ? 'text-gray-900' : 'text-gray-500')} />
      <span className="min-w-0 truncate">{label}</span>
    </button>
  )
}

function blockRow(block: Block, platform: Platform): RowModel {
  return {
    id: block.id,
    label: blockMeta[block.kind].label,
    hint: block.hidden || block.platforms[platform] ? undefined : 'Не показывается в этом превью',
    hidden: block.hidden,
    icon: blockIcons[block.kind],
  }
}

function menuRow(item: MenuItem): RowModel {
  return {
    id: item.id,
    label: item.label,
    hint: item.fixed ? 'По центру' : undefined,
    hidden: item.hidden,
    fixed: item.fixed,
    icon: menuIcons[item.icon],
  }
}

function Rows({
  rows,
  selectedId,
  onSelect,
  onToggle,
  onDrop,
}: {
  rows: RowModel[]
  selectedId: string | null
  onSelect: (id: string) => void
  onToggle: (id: string) => void
  onDrop: (fromId: string, toId: string) => void
}) {
  const [dragId, setDragId] = useState<string | null>(null)
  const [overId, setOverId] = useState<string | null>(null)

  function finish() {
    setDragId(null)
    setOverId(null)
  }

  return (
    <ul className="space-y-0.5">
      {rows.map((row) => {
        const selected = row.id === selectedId
        const over = overId === row.id && dragId !== null && dragId !== row.id
        return (
          <li
            key={row.id}
            className={cx(
              'flex items-center gap-0.5 rounded-lg pr-1',
              selected ? 'bg-gray-100' : 'hover:bg-gray-50',
              over && 'shadow-[inset_0_2px_0_0_#111827]',
            )}
            onDragOver={(event) => {
              if (!dragId || row.fixed) return
              event.preventDefault()
              event.dataTransfer.dropEffect = 'move'
              setOverId(row.id)
            }}
            onDrop={(event) => {
              event.preventDefault()
              const fromId = event.dataTransfer.getData('text/plain') || dragId
              if (fromId && fromId !== row.id && !row.fixed) onDrop(fromId, row.id)
              finish()
            }}
          >
            <span
              draggable={!row.fixed}
              role={row.fixed ? undefined : 'button'}
              aria-label={row.fixed ? undefined : `Переместить ${row.label}`}
              aria-hidden={row.fixed || undefined}
              tabIndex={row.fixed ? undefined : 0}
              className={cx(
                'flex size-8 shrink-0 items-center justify-center',
                row.fixed ? 'cursor-default text-gray-300' : 'cursor-grab text-gray-400 active:cursor-grabbing',
              )}
              onDragStart={(event) => {
                if (row.fixed) return
                event.dataTransfer.setData('text/plain', row.id)
                event.dataTransfer.effectAllowed = 'move'
                setDragId(row.id)
              }}
              onDragEnd={finish}
            >
              <GripVertical className="size-4" />
            </span>
            <button type="button" className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 py-1.5 text-left" onClick={() => onSelect(row.id)}>
              <row.icon className={cx('size-4 shrink-0', row.hidden ? 'text-gray-300' : 'text-gray-500')} />
              <span className="min-w-0">
                <span className={cx('block text-sm leading-5', selected ? 'font-semibold text-gray-900' : 'font-medium', row.hidden ? 'text-gray-400' : 'text-gray-800')}>
                  {row.label}
                </span>
                {row.hint && <span className="block truncate text-xs text-gray-500">{row.hint}</span>}
              </span>
            </button>
            <button
              type="button"
              className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-gray-400 hover:bg-white hover:text-gray-700 disabled:cursor-not-allowed disabled:text-gray-300 disabled:hover:bg-transparent"
              disabled={row.fixed}
              aria-label={row.fixed ? `${row.label} всегда на экране` : row.hidden ? `Показать ${row.label}` : `Скрыть ${row.label}`}
              onClick={() => onToggle(row.id)}
            >
              {row.hidden ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
            <button
              type="button"
              className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-gray-400 hover:bg-white hover:text-gray-700"
              aria-label={`Настройки: ${row.label}`}
              onClick={() => onSelect(row.id)}
            >
              <Settings2 className="size-4" />
            </button>
          </li>
        )
      })}
    </ul>
  )
}
