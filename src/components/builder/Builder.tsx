import { useEffect, useReducer, useState } from 'react'
import { ArrowLeft, Check, Eye, Link2, Minus, Plus, Smartphone, X } from 'lucide-react'
import type { BuilderAction } from '../../builder/model'
import {
  contentAction,
  createBuilderState,
  platformOptions,
  reduceBuilder,
  themeOptions,
  zoomSteps,
} from '../../builder/model'
import { Button, FeaturedIcon, cx } from '../ui'
import { Segmented } from './controls'
import { Inspector } from './Inspector'
import { PHONE_H, PHONE_W, PhonePreview } from './PhonePreview'
import { StructurePanel } from './StructurePanel'

export function Builder({
  active,
  focus,
  onBack,
  onNotify,
}: {
  active: boolean
  focus: number
  onBack: () => void
  onNotify: (text: string) => void
}) {
  const [state, dispatch] = useReducer(reduceBuilder, undefined, createBuilderState)
  const [saveState, setSaveState] = useState<'saved' | 'saving' | 'published'>('saved')
  const [tick, setTick] = useState(0)
  const [publishOpen, setPublishOpen] = useState(false)

  useEffect(() => {
    if (focus === 0) return
    dispatch({ type: 'set-section', section: 'home' })
  }, [focus])

  useEffect(() => {
    if (saveState !== 'saving') return
    const timer = window.setTimeout(() => setSaveState('saved'), 700)
    return () => window.clearTimeout(timer)
  }, [saveState, tick])

  useEffect(() => {
    if (!publishOpen) return
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setPublishOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [publishOpen])

  function send(action: BuilderAction) {
    dispatch(action)
    if (!contentAction(action.type)) return
    setSaveState('saving')
    setTick((value) => value + 1)
  }

  function share() {
    void navigator.clipboard.writeText('https://preview.brandapp.ru/sever').catch(() => undefined)
    onNotify('Ссылка на черновик скопирована. Её можно открыть без входа в кабинет.')
  }

  function preview() {
    onNotify('Открыт предпросмотр черновика')
  }

  function confirmPublish() {
    setPublishOpen(false)
    setSaveState('published')
    onNotify('Изменения опубликованы в приложении')
  }

  const scale = state.zoom / 100
  const zoomIndex = zoomSteps.indexOf(state.zoom)

  return (
    <div className={cx('fixed inset-0 z-40 flex flex-col bg-gray-100', !active && 'hidden')}>
      <header className="grid shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-4 border-b border-gray-200 bg-white px-4 py-3">
        <div className="flex items-center justify-self-start">
          <button
            type="button"
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            onClick={onBack}
          >
            <ArrowLeft className="size-4" />
            Назад
          </button>
        </div>

        <div className="flex items-center justify-center gap-2 justify-self-center">
          <Segmented label="Платформа превью" value={state.platform} options={platformOptions} onChange={(platform) => send({ type: 'set-platform', platform })} />
          <Segmented label="Тема превью" value={state.theme} options={themeOptions} onChange={(theme) => send({ type: 'set-theme', theme })} />
        </div>

        <div className="flex items-center justify-end gap-3 justify-self-end">
          <p className="inline-flex items-center gap-1.5 text-[13px] font-medium whitespace-nowrap text-gray-500" role="status">
            {saveState === 'saving' ? (
              <span className="size-1.5 rounded-full bg-gray-400" />
            ) : (
              <Check className="size-3.5 text-green-600" />
            )}
            {saveState === 'saving' ? 'Сохраняем…' : saveState === 'published' ? 'Опубликовано' : 'Сохранено в черновик'}
          </p>
          <Button variant="secondary" className="size-8 px-0" aria-label="Ссылка на черновик" title="Ссылка на черновик" onClick={share}>
            <Link2 className="size-3.5" />
          </Button>
          <Button variant="secondary" onClick={preview}>
            <Eye className="size-3.5" />
            Предпросмотр
          </Button>
          <Button variant="dark" onClick={() => setPublishOpen(true)}>
            Опубликовать
          </Button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <StructurePanel
          state={state}
          onSection={(section) => send({ type: 'set-section', section })}
          onSelectBlock={(id) => send({ type: 'select', selection: { scope: 'block', id } })}
          onToggleBlock={(id) => send({ type: 'toggle-block', id })}
          onReorderBlocks={(fromId, toId) => {
            const from = state.blocks.findIndex((block) => block.id === fromId)
            const to = state.blocks.findIndex((block) => block.id === toId)
            send({ type: 'reorder-blocks', from, to })
          }}
          onAddBlock={(kind) => send({ type: 'add-block', kind })}
          onSelectMenu={(scope, id) => send({ type: 'select', selection: { scope, id } })}
          onToggleMenu={(scope, id) => send({ type: 'toggle-menu', scope, id })}
          onReorderMenu={(scope, fromId, toId) => {
            const items = state[scope]
            const from = items.findIndex((item) => item.id === fromId)
            const to = items.findIndex((item) => item.id === toId)
            send({ type: 'reorder-menu', scope, from, to })
          }}
        />

        <div className="relative min-h-0 min-w-0 flex-1">
          <div
            className="absolute inset-0 overflow-auto"
            style={{
              backgroundColor: '#f3f4f6',
              backgroundImage: 'radial-gradient(rgba(17, 24, 39, 0.08) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          >
            <div className="flex min-h-full">
              <div className="m-auto px-8 py-12">
                <div style={{ width: PHONE_W * scale, height: PHONE_H * scale }} className="drop-shadow-xl">
                  <div style={{ width: PHONE_W, height: PHONE_H, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
                    <PhonePreview
                      state={state}
                      onSelectBlock={(id) => send({ type: 'select', selection: { scope: 'block', id } })}
                      onCloseDrawer={() => send({ type: 'clear-selection' })}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center rounded-lg border border-gray-200 bg-white p-1 shadow-xs" role="group" aria-label="Масштаб превью">
            <button
              type="button"
              className="flex size-8 cursor-pointer items-center justify-center rounded-md text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:text-gray-300"
              aria-label="Уменьшить"
              disabled={zoomIndex <= 0}
              onClick={() => send({ type: 'set-zoom', zoom: zoomSteps[zoomIndex - 1] })}
            >
              <Minus className="size-4" />
            </button>
            <span className="w-12 text-center text-xs font-medium text-gray-700">{state.zoom}%</span>
            <button
              type="button"
              className="flex size-8 cursor-pointer items-center justify-center rounded-md text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:text-gray-300"
              aria-label="Увеличить"
              disabled={zoomIndex >= zoomSteps.length - 1}
              onClick={() => send({ type: 'set-zoom', zoom: zoomSteps[zoomIndex + 1] })}
            >
              <Plus className="size-4" />
            </button>
          </div>
        </div>

        <Inspector
          state={state}
          onBlockPanel={(panel) => send({ type: 'set-block-panel', panel })}
          onMenuLabel={(scope, id, label) => send({ type: 'rename-menu', scope, id, label })}
        />
      </div>

      {publishOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-gray-900/70" onClick={() => setPublishOpen(false)} />
          <div role="dialog" aria-modal="true" aria-labelledby="publish-title" className="relative z-10 w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
            <button
              type="button"
              className="absolute top-4 right-4 cursor-pointer rounded-lg p-2 text-gray-400 hover:bg-gray-50 hover:text-gray-600"
              aria-label="Закрыть окно"
              onClick={() => setPublishOpen(false)}
            >
              <X className="size-5" />
            </button>
            <div className="flex gap-4 pr-8">
              <FeaturedIcon tone="brand" size="lg">
                <Smartphone className="size-6" />
              </FeaturedIcon>
              <div>
                <h2 id="publish-title" className="text-lg font-semibold text-gray-900">
                  Опубликовать в приложении
                </h2>
                <p className="mt-1 text-sm leading-6 text-gray-600">
                  Гости увидят новый главный экран в уже установленном приложении. Собирать новую версию для App Store и
                  Google Play не нужно.
                </p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <Button variant="secondary" onClick={() => setPublishOpen(false)}>
                Отмена
              </Button>
              <Button variant="dark" onClick={confirmPublish} autoFocus>
                Опубликовать
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
