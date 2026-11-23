import type { ButtonHTMLAttributes, ReactNode, SelectHTMLAttributes } from 'react'
import { ChevronDown } from 'lucide-react'

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}

const buttonVariants = {
  primary:
    'border border-gray-300 bg-white text-gray-800 shadow-xs hover:bg-gray-50 focus-visible:ring-gray-100',
  secondary:
    'border border-gray-300 bg-white text-gray-800 shadow-xs hover:bg-gray-50 focus-visible:ring-gray-100',
  promo:
    'border border-[#e4d3a2] bg-[#fbf6e8] text-[#8a6a1f] shadow-none hover:bg-[#f3e7c8] focus-visible:ring-amber-100',
  success:
    'border border-green-200 bg-green-50 text-green-800 shadow-xs hover:bg-green-50 focus-visible:ring-green-100',
  link: 'border border-transparent bg-transparent text-gray-600 shadow-none hover:bg-transparent hover:text-gray-900 focus-visible:ring-gray-100',
  dark: 'border border-transparent bg-gray-900 text-white shadow-xs hover:bg-gray-800 focus-visible:ring-gray-200',
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof buttonVariants
}

export function Button({ variant = 'secondary', className, type = 'button', ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={cx(
        'inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md text-[13px] font-medium transition focus-visible:outline-none focus-visible:ring-4 disabled:cursor-not-allowed',
        variant !== 'success' &&
          'disabled:border-gray-200 disabled:bg-gray-100 disabled:text-gray-400 disabled:shadow-none disabled:hover:bg-gray-100',
        variant === 'link' ? 'h-8 px-1' : 'h-8 px-2.5',
        buttonVariants[variant],
        className,
      )}
      {...props}
    />
  )
}

const dotTones = {
  gray: { wrap: 'bg-gray-50 text-gray-700 ring-gray-200', dot: 'bg-gray-400' },
  warning: { wrap: 'bg-gray-50 text-gray-700 ring-gray-200', dot: 'bg-gray-500' },
  info: { wrap: 'bg-gray-50 text-gray-500 ring-gray-200', dot: 'bg-gray-300' },
  success: { wrap: 'bg-green-50 text-green-800 ring-green-200', dot: 'bg-green-600' },
  error: { wrap: 'bg-red-50 text-red-700 ring-red-200', dot: 'bg-red-500' },
  brand: { wrap: 'bg-gray-900 text-white ring-gray-900', dot: 'bg-white' },
}

export function DotBadge({
  tone,
  children,
}: {
  tone: keyof typeof dotTones
  children: ReactNode
}) {
  const palette = dotTones[tone]
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset',
        palette.wrap,
      )}
    >
      <span className={cx('size-1.5 rounded-full', palette.dot)} />
      {children}
    </span>
  )
}

const barTones = {
  brand: 'bg-gray-900',
  success: 'bg-green-500',
  warning: 'bg-orange-500',
  error: 'bg-red-500',
  gray: 'bg-gray-300',
  info: 'bg-gray-400',
}

export function ProgressBar({
  value,
  tone = 'brand',
  size = 'md',
}: {
  value: number
  tone?: keyof typeof barTones
  size?: 'sm' | 'md'
}) {
  const safe = Math.max(0, Math.min(100, value))
  return (
    <div
      className={cx('w-full overflow-hidden rounded-full bg-gray-100', size === 'sm' ? 'h-1.5' : 'h-2')}
      role="progressbar"
      aria-valuenow={safe}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cx('h-full rounded-full transition-all duration-700 ease-out', barTones[tone])}
        style={{ width: `${safe}%` }}
      />
    </div>
  )
}

export function FloatingDemoToggle({
  checked,
  onChange,
}: {
  checked: boolean
  onChange: () => void
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className="fixed right-6 bottom-6 z-[60] flex max-w-[220px] cursor-pointer items-center gap-2.5 rounded-full border border-gray-200 bg-white/95 px-3 py-2 text-left shadow-lg backdrop-blur-sm transition hover:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gray-100"
    >
      <span
        className={cx(
          'relative h-5 w-9 shrink-0 rounded-full transition-colors',
          checked ? 'bg-gray-900' : 'bg-gray-300',
        )}
      >
        <span
          className={cx(
            'absolute top-0.5 left-0.5 size-4 rounded-full bg-white shadow-sm transition-transform',
            checked ? 'translate-x-4' : 'translate-x-0',
          )}
        />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-xs font-medium text-gray-800">Заполнить все шаги</span>
        <span className="block truncate text-[11px] text-gray-500">Режим демонстрации</span>
      </span>
    </button>
  )
}

const iconTones = {
  brand: 'bg-gray-100 text-gray-800',
  warning: 'bg-orange-100 text-orange-700',
  success: 'bg-green-100 text-green-700',
  error: 'bg-red-50 text-red-600',
  info: 'bg-gray-100 text-gray-700',
}

export function FeaturedIcon({
  children,
  tone = 'brand',
  size = 'md',
}: {
  children: ReactNode
  tone?: keyof typeof iconTones
  size?: 'md' | 'lg'
}) {
  return (
    <div
      className={cx(
        'flex shrink-0 items-center justify-center rounded-full',
        size === 'lg' ? 'size-12' : 'size-10',
        iconTones[tone],
      )}
    >
      {children}
    </div>
  )
}

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  sizeVariant?: 'sm' | 'md'
}

export function Select({ className, sizeVariant = 'md', children, ...props }: SelectProps) {
  return (
    <div className="relative w-full">
      <select
        className={cx(
          'w-full cursor-pointer appearance-none rounded-md border border-gray-300 bg-white text-gray-900 shadow-xs',
          'outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100',
          'disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400',
          sizeVariant === 'sm' ? 'h-8 py-1.5 pr-8 pl-2.5 text-xs font-medium' : 'h-10 py-2 pr-10 pl-3 text-sm',
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        className={cx(
          'pointer-events-none absolute top-1/2 -translate-y-1/2 text-gray-400',
          sizeVariant === 'sm' ? 'right-2 size-3.5' : 'right-3 size-4',
        )}
        aria-hidden
      />
    </div>
  )
}
