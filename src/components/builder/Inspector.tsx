import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'
import type { BlockPanel, BuilderState } from '../../builder/model'
import { blockMeta } from '../../builder/model'
import { cx } from '../ui'
import { FieldLabel, Segmented, fieldClass } from './controls'

export function Inspector({
  state,
  onBlockPanel,
  onMenuLabel,
}: {
  state: BuilderState
  onBlockPanel: (panel: BlockPanel) => void
  onMenuLabel: (scope: 'tabs' | 'drawer', id: string, label: string) => void
}) {
  const block =
    state.section === 'home' && state.selection?.scope === 'block'
      ? state.blocks.find((entry) => entry.id === state.selection?.id)
      : undefined

  return (
    <aside className="flex w-[380px] shrink-0 flex-col border-l border-gray-200 bg-white">
      {block ? (
        <div className="border-b border-gray-200 p-3">
          <Segmented
            block
            label="Настройки блока"
            value={state.blockPanel}
            options={[
              { id: 'appearance', label: 'Оформление' },
              { id: 'content', label: 'Контент' },
            ]}
            onChange={onBlockPanel}
          />
        </div>
      ) : (
        <div className="border-b border-gray-200 px-4 py-3.5">
          <h2 className="text-sm font-semibold text-gray-900">{panelTitle(state)}</h2>
        </div>
      )}
      <div className="min-h-0 flex-1 overflow-y-auto">
        {block ? (
          state.blockPanel === 'appearance' ? (
            <Appearance name={blockMeta[block.kind].label} />
          ) : (
            <ContentExample name={blockMeta[block.kind].label} />
          )
        ) : (
          <SectionBody state={state} onMenuLabel={onMenuLabel} />
        )}
      </div>
    </aside>
  )
}

function panelTitle(state: BuilderState) {
  if (state.section === 'palette') return 'Палитра'
  if (state.section === 'navigation') return 'Навигация'
  if (state.section === 'catalog') return 'Каталог'
  if (state.section === 'splash') return 'Экран загрузки'
  if (state.section === 'icon') return 'Иконка приложения'
  return 'Стартовый экран'
}

function SectionBody({
  state,
  onMenuLabel,
}: {
  state: BuilderState
  onMenuLabel: (scope: 'tabs' | 'drawer', id: string, label: string) => void
}) {
  if (state.section === 'palette') return <Palette />
  if (state.section === 'catalog') return <Catalog />
  if (state.section === 'splash') return <Splash />
  if (state.section === 'icon') return <AppIcon />
  if (state.section === 'navigation') return <NavigationSettings state={state} onMenuLabel={onMenuLabel} />
  return (
    <Empty
      title="Блок не выбран"
      text="Выберите блок слева, чтобы открыть оформление и контент."
    />
  )
}

function NavigationSettings({
  state,
  onMenuLabel,
}: {
  state: BuilderState
  onMenuLabel: (scope: 'tabs' | 'drawer', id: string, label: string) => void
}) {
  const selection = state.selection
  if (!selection || (selection.scope !== 'tabs' && selection.scope !== 'drawer')) {
    return (
      <Empty
        title="Пункт не выбран"
        text="Выберите пункт нижнего или бокового меню слева."
      />
    )
  }
  const scope = selection.scope
  const item = state[scope].find((entry) => entry.id === selection.id)
  if (!item) return null
  return (
    <Group title={scope === 'tabs' ? 'Нижнее меню' : 'Боковое меню'}>
      <label className="block">
        <FieldLabel>Название</FieldLabel>
        <input
          className={fieldClass}
          value={item.label}
          aria-label="Название пункта"
          onChange={(event) => onMenuLabel(scope, item.id, event.target.value)}
        />
      </label>
      {item.fixed && <p className="text-sm leading-6 text-gray-500">Центральная кнопка QR-кода остаётся на экране.</p>}
    </Group>
  )
}

function Appearance({ name }: { name: string }) {
  return (
    <div>
      <p className="px-4 pt-4 text-sm font-semibold text-gray-900">{name}</p>
      <Group title="Блок">
        <StaticChoice label="Фон блока" value="Нет" options={['Нет', 'Цвет', 'Градиент', 'Картинка']} />
        <StaticChoice label="Скругление углов" value="Нет" options={['Нет', '8px', '16px', '24px']} />
        <StaticChoice label="Обводка блока" value="Нет" options={['Нет', '1px', '2px', '3px']} />
        <StaticChoice label="Тень блока" value="Нет" options={['Нет', 'S', 'M', 'L']} />
        <StaticSelect label="Эффект блока" value="Нет" />
        <StaticPx label="Внутренний отступ" value="16" />
      </Group>
      <Group title="Карточка">
        <StaticChoice label="Фон карточки" value="Нет" options={['Нет', 'Цвет', 'Градиент', 'Картинка']} />
        <StaticColor label="Цвет фона" hex="f2f2f2" opacity="100" />
        <StaticChoice label="Скругление углов" value="Нет" options={['Нет', '8px', '16px', '24px']} />
        <StaticChoice label="Тень карточки" value="Нет" options={['Нет', 'S', 'M', 'L']} />
        <StaticSelect label="Эффект карточки" value="Нет" />
        <StaticPx label="Высота карточки" value="64" />
        <StaticPx label="Внутренний отступ" value="16" />
      </Group>
      <Group title="Элементы">
        <StaticChoice label="Разделитель колонок" value="Нет" options={['Нет', '1px', '2px', '3px']} />
        <StaticColor label="Цвет" hex="e0e0e0" />
        <StaticColor label="Цвет текста" hex="000000" />
      </Group>
    </div>
  )
}

function ContentExample({ name }: { name: string }) {
  const items = [
    { title: 'Статус', value: 'Базовый' },
    { title: 'Бонусы', value: '2 500' },
    { title: 'Имя', value: 'Александр' },
  ]
  return (
    <div>
      <p className="px-4 pt-4 text-sm font-semibold text-gray-900">{name}</p>
      {items.map((item, index) => (
        <Group key={item.title} title={`Элемент ${index + 1}`}>
          <StaticField label="Заголовок" value={item.title} />
          <StaticField label="Значение" value={item.value} />
        </Group>
      ))}
    </div>
  )
}

const paletteRows: { label: string; hex: string; opacity?: string }[] = [
  { label: 'Бренд (основной)', hex: '2f80ed' },
  { label: 'Вторичный', hex: 'c1d9fa' },
  { label: 'Третичный', hex: 'ed7e2f' },
  { label: 'Основной фон', hex: 'ffffff' },
  { label: 'Вторичный фон', hex: 'f2f2f2' },
  { label: 'Альтернативный фон', hex: 'd3e7ff' },
  { label: 'Основной текст', hex: '000000' },
  { label: 'Вторичный текст', hex: '444444' },
  { label: 'Обводка', hex: 'e0e0e0' },
  { label: 'Затемнение фона', hex: '000000', opacity: '40' },
  { label: 'Системные иконки', hex: 'ffffff' },
]

function Palette() {
  return (
    <div className="space-y-4 px-4 py-5">
      {paletteRows.map((row) => (
        <StaticColor key={row.label} label={row.label} hex={row.hex} opacity={row.opacity} />
      ))}
    </div>
  )
}

function Catalog() {
  const options = ['Список', 'Сетка', 'Крупные карточки']
  return (
    <div className="px-4 py-5">
      <h3 className="text-sm font-semibold text-gray-900">Варианты отображения категорий</h3>
      <div className="mt-4 space-y-2">
        {options.map((option) => (
          <div
            key={option}
            className={cx(
              'rounded-lg border px-3 py-2.5 text-sm',
              option === 'Список' ? 'border-gray-900 bg-gray-50 font-medium text-gray-900' : 'border-gray-200 text-gray-700',
            )}
          >
            {option}
          </div>
        ))}
      </div>
    </div>
  )
}

function Splash() {
  return (
    <div className="space-y-4 px-4 py-5">
      <h3 className="text-sm font-semibold text-gray-900">Медиа</h3>
      <div className="rounded-lg border border-dashed border-gray-300 bg-gray-50 px-4 py-10 text-center text-sm text-gray-500">
        Файл не выбран
      </div>
      <Requirements
        lines={[
          'Соотношение сторон: 9:16 (портрет)',
          'Рекомендуемый размер: 1080×1920 px',
          'Форматы: WebP, PNG, JPG',
          'Размер файла: до 5 МБ',
        ]}
        note="На разных экранах возможна обрезка по краям. Важнее пропорции, чем точные пиксели."
      />
    </div>
  )
}

function AppIcon() {
  return (
    <div className="space-y-5 px-4 py-5">
      <div className="rounded-lg border border-dashed border-gray-300 bg-gray-50 px-4 py-10 text-center text-sm text-gray-500">
        Файл не выбран
      </div>
      <Requirements
        lines={[
          'Соотношение сторон: 1:1 (квадрат)',
          'Рекомендуемый размер: 1024×1024 px',
          'Форматы: PNG, WebP, JPG',
          'Размер файла: до 5 МБ',
        ]}
        note="App Store и Google Play: квадрат без прозрачности (iOS — без alpha). Не добавляйте скругление и тень — система применит маску на устройстве."
      />
      <div className="space-y-4 border-t border-gray-200 pt-5">
        <h3 className="text-sm font-semibold text-gray-900">Подпись на экране</h3>
        <StaticField label="Название приложения" value="Север" />
        <StaticChoice label="Цвет названия" value="Авто" options={['Авто', 'Светлые', 'Тёмные']} />
      </div>
    </div>
  )
}

function Requirements({ lines, note }: { lines: string[]; note: string }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
      <p className="text-sm font-semibold text-gray-900">Требования к файлу</p>
      <ul className="mt-2 space-y-1">
        {lines.map((line) => (
          <li key={line} className="text-sm leading-5 text-gray-600">
            {line}
          </li>
        ))}
      </ul>
      <p className="mt-2 text-sm leading-5 text-gray-500">{note}</p>
    </div>
  )
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-b border-gray-200 px-4 py-5 last:border-b-0">
      <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  )
}

function Empty({ title, text }: { title: string; text: string }) {
  return (
    <div className="px-6 py-16 text-center">
      <p className="text-sm font-semibold text-gray-900">{title}</p>
      <p className="mt-1 text-sm leading-6 text-gray-500">{text}</p>
    </div>
  )
}

function StaticChoice({ label, options, value }: { label: string; options: string[]; value: string }) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <div
        className="grid rounded-lg border border-gray-200 bg-white p-0.5 shadow-xs"
        style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
      >
        {options.map((option) => (
          <span
            key={option}
            className={cx(
              'rounded-md px-1 py-1.5 text-center text-[13px] font-medium',
              option === value ? 'bg-gray-100 text-gray-900' : 'text-gray-500',
            )}
          >
            {option}
          </span>
        ))}
      </div>
    </div>
  )
}

function StaticSelect({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <div className="flex h-9 items-center justify-between rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-900 shadow-xs">
        {value}
        <ChevronDown className="size-4 text-gray-400" />
      </div>
    </div>
  )
}

function StaticField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <div className="flex h-9 items-center rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-900 shadow-xs">{value}</div>
    </div>
  )
}

function StaticPx({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <div className="flex items-center gap-2">
        <div className="flex h-9 w-20 items-center rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-900 shadow-xs">{value}</div>
        <span className="text-sm text-gray-500">px</span>
      </div>
    </div>
  )
}

function StaticColor({ label, hex, opacity }: { label: string; hex: string; opacity?: string }) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <div className="flex items-center gap-2">
        <span className="size-9 shrink-0 rounded-lg border border-gray-200" style={{ backgroundColor: `#${hex}` }} />
        <span className="flex h-9 min-w-0 flex-1 items-center rounded-lg border border-gray-300 bg-white px-3 font-mono text-sm text-gray-900 shadow-xs">
          {hex}
        </span>
        {opacity && (
          <>
            <span className="flex h-9 w-14 items-center justify-center rounded-lg border border-gray-300 bg-white text-sm text-gray-900 shadow-xs">
              {opacity}
            </span>
            <span className="text-sm text-gray-500">%</span>
          </>
        )}
      </div>
    </div>
  )
}
