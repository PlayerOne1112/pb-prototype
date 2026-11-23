import { useLayoutEffect, useRef, useState } from 'react'
import { BookOpen, Check, Clock, Palette, Plus, Sparkles } from 'lucide-react'
import type { ActionId, CardAction, FilterId, StatusKind } from '../data'
import { filterOptions } from '../data'
import type { LaunchCardView } from '../launchData'
import { filterLaunchCounts, launchGroups } from '../launchData'
import { Button, cx } from './ui'

function visibleActions(card: LaunchCardView) {
  if (card.promo) return card.actions
  if (card.status.kind === 'success') {
    return card.actions.filter(
      (action) =>
        action.tone === 'promo' ||
        action.id === 'open-catalog' ||
        action.id === 'add-point' ||
        action.id === 'set-hours',
    )
  }
  return card.actions
}

function actionVariant(tone: CardAction['tone']) {
  if (tone === 'promo') return 'promo' as const
  if (tone === 'secondary') return 'link' as const
  return 'primary' as const
}

function ReviewMark() {
  return (
    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center" aria-hidden>
      <svg viewBox="0 0 20 20" className="size-5">
        <circle cx="10" cy="10" r="7.25" fill="none" stroke="#f97316" strokeWidth="1.75" />
        <path d="M10 2.75a7.25 7.25 0 0 1 0 14.5V10Z" fill="#f97316" />
      </svg>
    </span>
  )
}

function StatusMark({ kind }: { kind: StatusKind }) {
  if (kind === 'success') {
    return (
      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-green-600 text-white" aria-hidden>
        <Check className="size-3" strokeWidth={3} />
      </span>
    )
  }

  if (kind === 'error') {
    return <span className="mt-0.5 size-5 shrink-0 rounded-full border-2 border-red-500 bg-white" aria-hidden />
  }

  if (kind === 'info') return <ReviewMark />

  return <span className="mt-0.5 size-5 shrink-0 rounded-full border-2 border-gray-300 bg-white" aria-hidden />
}

export function Checklist({
  cards,
  filter,
  onFilter,
  onAction,
}: {
  cards: LaunchCardView[]
  filter: FilterId
  onFilter: (filter: FilterId) => void
  onAction: (id: ActionId, cardId: number) => void
}) {
  const counts = filterLaunchCounts(cards)
  const sectionRef = useRef<HTMLElement>(null)
  const [fullHeight, setFullHeight] = useState<number>()
  const visible = filter === 'all' ? cards : cards.filter((card) => card.bucket === filter)

  useLayoutEffect(() => {
    if (filter !== 'all' || !sectionRef.current) return
    setFullHeight(sectionRef.current.offsetHeight)
  }, [filter, cards])

  const grouped = launchGroups
    .map((group) => ({
      ...group,
      cards: visible.filter((card) => card.group === group.id),
    }))
    .filter((group) => group.cards.length > 0)

  return (
    <section
      ref={sectionRef}
      className="flex flex-col gap-4 [overflow-anchor:none]"
      style={filter === 'all' || !fullHeight ? undefined : { minHeight: fullHeight }}
    >
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Фильтр шагов">
        {filterOptions.map((option) => {
          const selected = filter === option.id
          return (
            <button
              key={option.id}
              type="button"
              role="tab"
              aria-selected={selected}
              className={cx(
                'inline-flex cursor-pointer items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium whitespace-nowrap transition',
                selected
                  ? 'border border-gray-300 bg-white text-gray-900 shadow-xs'
                  : 'border border-transparent text-gray-500 hover:text-gray-900',
              )}
              onClick={() => onFilter(option.id)}
            >
              {option.label}
              <span
                className={cx(
                  'rounded-full px-2 py-0.5 text-xs font-medium',
                  selected ? 'bg-gray-100 text-gray-700' : 'bg-gray-100 text-gray-600',
                )}
              >
                {counts[option.id]}
              </span>
            </button>
          )
        })}
      </div>

      {grouped.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
          <p className="text-sm font-semibold text-gray-900">В этой группе шагов ничего нет</p>
          <p className="mt-1 text-sm text-gray-500">Смените фильтр, чтобы увидеть остальные пункты.</p>
          <div className="mt-4">
            <Button variant="secondary" onClick={() => onFilter('all')}>
              Показать все шаги
            </Button>
          </div>
        </div>
      ) : (
        grouped.map((group) => (
          <section key={group.id} className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <div className="border-b border-gray-200 px-5 py-4">
              <h2 className="text-base font-semibold text-gray-900">{group.title}</h2>
            </div>
            <ul>
              {group.cards.map((card) => {
                const actions = visibleActions(card)
                return (
                  <li
                    key={card.id}
                    id={`card-${card.id}`}
                    className={cx(
                      'scroll-mt-6 border-b border-gray-200 px-5 py-4 last:border-b-0',
                      card.promo && 'bg-[#fbf6e8]',
                    )}
                  >
                    <div className="flex gap-3">
                      {!card.promo && <StatusMark kind={card.status.kind} />}
                      {card.promo && (
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center text-[#8a6a1f]" aria-hidden>
                          <Sparkles className="size-4" />
                        </span>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <p className="text-sm font-semibold text-gray-900">{card.title}</p>
                          {card.status.kind === 'info' && !card.promo && (
                            <span className="shrink-0 rounded-full bg-orange-50 px-2 py-0.5 text-xs font-medium text-orange-800 ring-1 ring-orange-200 ring-inset">
                              На проверке
                            </span>
                          )}
                        </div>
                        <p
                          className={cx(
                            'mt-1 max-w-3xl text-sm leading-6',
                            card.promo ? 'text-[#8a6a1f]/80' : 'text-gray-500',
                          )}
                        >
                          {card.description}
                        </p>

                        {card.alert && card.status.kind !== 'success' && (
                          <div className="mt-3 flex max-w-3xl gap-2.5 rounded-lg border border-orange-200 bg-orange-50 px-3 py-2.5">
                            <Clock className="mt-0.5 size-4 shrink-0 text-orange-600" aria-hidden />
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-gray-900">{card.alert.title}</p>
                              <p className="mt-0.5 text-sm leading-5 text-orange-950/80">{card.alert.text}</p>
                            </div>
                          </div>
                        )}

                        {card.items.length > 0 && (
                          <ul className="mt-3 max-w-3xl space-y-2">
                            {card.items.map((item) => (
                              <li key={item.id} className="flex items-start gap-2.5">
                                <StatusMark kind={item.kind} />
                                <div className="min-w-0 pt-0.5">
                                  <p className="text-sm font-medium text-gray-800">{item.title}</p>
                                  {item.note && (
                                    <p
                                      className={cx(
                                        'mt-0.5 text-xs leading-5',
                                        item.kind === 'error' ? 'text-red-600' : 'text-gray-500',
                                      )}
                                    >
                                      {item.note}
                                    </p>
                                  )}
                                </div>
                              </li>
                            ))}
                          </ul>
                        )}

                        {actions.length > 0 && (
                          <div className="mt-3 flex flex-wrap items-center gap-2">
                            {actions.map((action) => (
                              <Button
                                key={`${card.id}-${action.id}`}
                                variant={actionVariant(action.tone)}
                                onClick={() => onAction(action.id, card.id)}
                              >
                                {action.icon === 'palette' && <Palette className="size-3.5" />}
                                {action.tone === 'primary' && !action.icon && <Plus className="size-3.5" />}
                                {action.icon === 'book' && <BookOpen className="size-3.5" />}
                                {(action.tone === 'promo' || action.icon === 'spark') && (
                                  <Sparkles className="size-3.5" />
                                )}
                                {action.label}
                              </Button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          </section>
        ))
      )}
    </section>
  )
}
