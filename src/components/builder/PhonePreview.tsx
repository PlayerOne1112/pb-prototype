import { BatteryFull, Coffee, Signal, Wifi } from 'lucide-react'
import type { CSSProperties } from 'react'
import type { Block, BuilderState, Palette } from '../../builder/model'
import { paletteFor } from '../../builder/model'
import { cx } from '../ui'
import { menuIcons } from './icons'

export const PHONE_W = 340
export const PHONE_H = 680

const qrCells = [1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1]
const places = [
  ['Тверская', 'до 22:00'],
  ['Невский', 'до 23:00'],
  ['Петроградская', 'до 22:00'],
]
const products = ['Капучино', 'Раф ванильный', 'Круассан']

export function PhonePreview({
  state,
  onSelectBlock,
  onCloseDrawer,
}: {
  state: BuilderState
  onSelectBlock: (id: string) => void
  onCloseDrawer: () => void
}) {
  const palette = paletteFor(state.tokens, state.theme)
  const visibleBlocks = state.blocks.filter((block) => !block.hidden && block.platforms[state.platform])
  const visibleTabs = state.tabs.filter((item) => !item.hidden)
  const visibleDrawer = state.drawer.filter((item) => !item.hidden)
  const ios = state.platform === 'ios'
  const outerRadius = ios ? 36 : 26
  const innerRadius = outerRadius - 10

  return (
    <div className="h-full w-full bg-gray-900 shadow-xl" style={{ borderRadius: outerRadius, padding: 10 }}>
      <div
        className="relative flex h-full flex-col overflow-hidden"
        style={{ borderRadius: innerRadius, background: palette.background, color: palette.text, fontFamily: palette.bodyFont }}
      >
        {ios ? (
          <span className="absolute top-2 left-1/2 z-20 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
        ) : (
          <span className="absolute top-2.5 left-1/2 z-20 size-2.5 -translate-x-1/2 rounded-full bg-black" />
        )}

        <div style={{ background: palette.accent, color: palette.onAccent }}>
          <div className={cx('flex items-center justify-between px-5 text-[11px] font-semibold', ios ? 'pt-8' : 'pt-4')}>
            <span>9:41</span>
            <span className="flex items-center gap-1">
              <Signal className="size-3" />
              <Wifi className="size-3" />
              <BatteryFull className="size-3.5" />
            </span>
          </div>
          <div className="px-4 pt-1 pb-4">
            <p className="text-xs" style={{ opacity: 0.72 }}>
              Москва
            </p>
            <p className="text-lg font-semibold" style={{ fontFamily: palette.headingFont }}>
              Север
            </p>
          </div>
        </div>

        <div className="relative min-h-0 flex-1">
          <div className="h-full overflow-y-auto px-3 py-3" style={{ display: 'flex', flexDirection: 'column', gap: palette.gap }}>
            {visibleBlocks.length === 0 ? (
              <p className="px-2 py-8 text-center text-sm" style={{ color: palette.muted }}>
                На этом экране нет видимых блоков
              </p>
            ) : (
              visibleBlocks.map((block) => (
                <BlockView
                  key={block.id}
                  block={block}
                  palette={palette}
                  selected={state.selection?.scope === 'block' && state.selection.id === block.id}
                  onSelect={() => onSelectBlock(block.id)}
                />
              ))
            )}
          </div>

          {state.selection?.scope === 'drawer' && (
            <div className="absolute inset-0 z-10 flex">
              <div className="flex h-full w-[78%] flex-col px-4 py-4" style={{ background: palette.card }}>
                <p className="text-base font-semibold" style={{ fontFamily: palette.headingFont }}>
                  Меню
                </p>
                <div className="mt-3 space-y-1">
                  {visibleDrawer.length === 0 ? (
                    <p className="text-sm" style={{ color: palette.muted }}>
                      Все пункты скрыты
                    </p>
                  ) : (
                    visibleDrawer.map((item) => {
                      const Icon = menuIcons[item.icon]
                      const selected = state.selection?.scope === 'drawer' && state.selection.id === item.id
                      return (
                        <div
                          key={item.id}
                          className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium"
                          style={{ background: selected ? palette.background : 'transparent' }}
                        >
                          <Icon className="size-4" style={{ color: palette.accentInk }} />
                          {item.label}
                        </div>
                      )
                    })
                  )}
                </div>
              </div>
              <button type="button" className="h-full flex-1 cursor-pointer bg-black/40" aria-label="Закрыть меню" onClick={onCloseDrawer} />
            </div>
          )}
        </div>

        <div className="shrink-0" style={{ background: palette.card, borderTop: `1px solid ${palette.line}` }}>
          <div
            className="grid items-end px-1 pt-2"
            style={{ gridTemplateColumns: `repeat(${Math.max(visibleTabs.length, 1)}, minmax(0, 1fr))` }}
          >
            {visibleTabs.map((item, index) => {
              const Icon = menuIcons[item.icon]
              const raised = item.icon === 'qr' && index === Math.floor((visibleTabs.length - 1) / 2)
              const active = item.id === 'home'
              if (raised) {
                return (
                  <div key={item.id} className="flex justify-center">
                    <span
                      className="-mt-5 flex size-11 items-center justify-center rounded-full shadow-xs"
                      style={{ background: palette.accent, color: palette.onAccent }}
                    >
                      <Icon className="size-5" />
                    </span>
                  </div>
                )
              }
              return (
                <div
                  key={item.id}
                  className="flex flex-col items-center gap-1 pb-1 text-[10px]"
                  style={{ color: active ? palette.accentInk : palette.muted }}
                >
                  <Icon className="size-4" />
                  <span className="max-w-full truncate">{item.label}</span>
                </div>
              )
            })}
          </div>
          <div className={cx('mx-auto mb-1.5 h-1 rounded-full', ios ? 'w-28' : 'w-8')} style={{ background: palette.dark ? 'rgba(246,241,234,0.35)' : 'rgba(17,24,39,0.28)' }} />
        </div>
      </div>
    </div>
  )
}

function BlockView({
  block,
  palette,
  selected,
  onSelect,
}: {
  block: Block
  palette: Palette
  selected: boolean
  onSelect: () => void
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onSelect()
        }
      }}
      className="cursor-pointer text-left"
      style={{ borderRadius: palette.radius, boxShadow: selected ? `0 0 0 2px ${palette.accentInk}` : undefined }}
    >
      {block.kind === 'loyalty' && <Loyalty palette={palette} />}
      {block.kind === 'banners' && <Banners block={block} palette={palette} />}
      {block.kind === 'places' && <Places block={block} palette={palette} />}
      {block.kind === 'products' && <Products block={block} palette={palette} />}
      {block.kind === 'greeting' && <Greeting block={block} palette={palette} />}
    </div>
  )
}

function cardStyle(palette: Palette): CSSProperties {
  return {
    background: palette.card,
    borderRadius: palette.radius,
    boxShadow: palette.dark ? 'none' : '0px 1px 2px rgba(16, 24, 40, 0.06)',
    border: palette.dark ? '1px solid rgba(246, 241, 234, 0.08)' : 'none',
  }
}

function Loyalty({ palette }: { palette: Palette }) {
  return (
    <div className="flex items-center justify-between p-4" style={cardStyle(palette)}>
      <div>
        <p className="text-xs" style={{ color: palette.muted }}>
          Бонусный баланс
        </p>
        <p className="mt-1 text-2xl font-semibold" style={{ color: palette.accentInk, fontFamily: palette.headingFont }}>
          1 240
        </p>
        <p className="text-xs" style={{ color: palette.muted }}>
          баллов
        </p>
      </div>
      <div className="grid size-16 grid-cols-5 gap-0.5 p-1" style={{ background: palette.dark ? '#1A1410' : '#FFFFFF', borderRadius: 6, border: `1px solid ${palette.line}` }}>
        {qrCells.map((cell, index) => (
          <span key={index} style={{ background: cell ? palette.accent : 'transparent' }} />
        ))}
      </div>
    </div>
  )
}

function Banners({ block, palette }: { block: Block; palette: Palette }) {
  if (block.display === 'grid') {
    return (
      <div>
        {block.title && (
          <p className="mb-2 text-sm font-semibold" style={{ fontFamily: palette.headingFont }}>
            {block.title}
          </p>
        )}
        <div className="grid grid-cols-2 gap-2">
          <Promo title="Двойные баллы" text="На напитки в зале" palette={palette} />
          <Promo title="Десерт к кофе" text="В будни до 12:00" palette={palette} />
        </div>
      </div>
    )
  }

  return (
    <div>
      <Promo
        eyebrow={block.title}
        title="Двойные баллы до воскресенья"
        text="На все напитки в зале"
        palette={palette}
      />
      {block.display === 'carousel' && (
        <div className="mt-2 flex justify-center gap-1">
          <span className="size-1.5 rounded-full" style={{ background: palette.accentInk }} />
          <span className="size-1.5 rounded-full" style={{ background: palette.line }} />
          <span className="size-1.5 rounded-full" style={{ background: palette.line }} />
        </div>
      )}
    </div>
  )
}

function Promo({
  eyebrow,
  title,
  text,
  palette,
}: {
  eyebrow?: string
  title: string
  text: string
  palette: Palette
}) {
  return (
    <div className="p-4" style={{ background: palette.promo, borderRadius: palette.radius }}>
      {eyebrow && (
        <p className="text-xs font-medium" style={{ color: palette.accentInk }}>
          {eyebrow}
        </p>
      )}
      <p className={cx('font-semibold', eyebrow ? 'mt-1 text-base' : 'text-sm')} style={{ fontFamily: palette.headingFont, color: palette.text }}>
        {title}
      </p>
      <p className="mt-1 text-sm" style={{ color: palette.muted }}>
        {text}
      </p>
    </div>
  )
}

function Places({ block, palette }: { block: Block; palette: Palette }) {
  return (
    <div>
      {block.title && (
        <p className="mb-2 text-sm font-semibold" style={{ fontFamily: palette.headingFont }}>
          {block.title}
        </p>
      )}
      <div className="space-y-2">
        {places.map(([place, hours]) => (
          <div key={place} className="flex items-center justify-between px-3 py-2.5" style={cardStyle(palette)}>
            <span className="text-sm font-medium">{place}</span>
            <span className="text-xs" style={{ color: palette.muted }}>
              {hours}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function Products({ block, palette }: { block: Block; palette: Palette }) {
  return (
    <div>
      {block.title && (
        <p className="mb-2 text-sm font-semibold" style={{ fontFamily: palette.headingFont }}>
          {block.title}
        </p>
      )}
      <div className="grid grid-cols-3 gap-2">
        {products.map((item) => (
          <div key={item} className="p-2.5" style={cardStyle(palette)}>
            <span
              className="flex size-8 items-center justify-center"
              style={{ background: palette.background, color: palette.accentInk, borderRadius: Math.max(8, palette.radius - 6) }}
            >
              <Coffee className="size-4" />
            </span>
            <p className="mt-2 text-xs font-medium">{item}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function Greeting({ block, palette }: { block: Block; palette: Palette }) {
  return (
    <p className="px-1 text-base font-semibold" style={{ fontFamily: palette.headingFont, color: palette.text }}>
      {block.title || 'Приветствие'}
    </p>
  )
}
