import { useEffect, useState, type ReactNode } from 'react'
import { normalizeHex } from '../../builder/model'
import { cx } from '../ui'

export function Segmented<T extends string>({
  value,
  onChange,
  options,
  label,
  block,
}: {
  value: T
  onChange: (value: T) => void
  options: readonly { id: T; label: string }[]
  label: string
  block?: boolean
}) {
  return (
    <div
      className={cx('rounded-lg border border-gray-200 bg-white p-0.5 shadow-xs', block ? 'grid w-full' : 'inline-flex')}
      style={block ? { gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` } : undefined}
      role="radiogroup"
      aria-label={label}
    >
      {options.map((option) => {
        const selected = option.id === value
        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={selected}
            className={cx(
              'cursor-pointer rounded-md px-2.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-200',
              block && 'min-w-0 px-1',
              selected ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:text-gray-900',
            )}
            onClick={() => onChange(option.id)}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

export function FieldLabel({ children }: { children: ReactNode }) {
  return <span className="mb-1.5 block text-sm font-medium text-gray-700">{children}</span>
}

export const fieldClass =
  'w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-xs outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-100'

export function SliderField({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  onChange: (value: number) => void
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center justify-between text-sm font-medium text-gray-700">
        {label}
        <span className="font-normal text-gray-500">{value} px</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full cursor-pointer"
      />
    </label>
  )
}

export function CheckRow({ checked, label, onChange }: { checked: boolean; label: string; onChange: () => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-gray-700">
      <input type="checkbox" checked={checked} onChange={onChange} className="size-4 accent-gray-900" />
      {label}
    </label>
  )
}

export function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  const [draft, setDraft] = useState(value)

  useEffect(() => {
    setDraft(value)
  }, [value])

  return (
    <label className="flex items-center justify-between gap-3">
      <span className="text-sm font-medium text-gray-700">{label}</span>
      <span className="flex items-center gap-2">
        <input
          type="color"
          value={value}
          aria-label={label}
          onChange={(event) => onChange(event.target.value)}
          className="size-8 cursor-pointer rounded-md border border-gray-300 bg-white p-1"
        />
        <input
          value={draft}
          spellCheck={false}
          aria-label={`${label}, код цвета`}
          onChange={(event) => {
            setDraft(event.target.value)
            const next = normalizeHex(event.target.value)
            if (next) onChange(next)
          }}
          className="w-[88px] rounded-md border border-gray-300 bg-white px-2 py-1 font-mono text-xs text-gray-700 uppercase shadow-xs outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-100"
        />
      </span>
    </label>
  )
}
