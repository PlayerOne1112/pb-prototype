import { useState, type ReactNode } from 'react'
import { ChevronDown, ChevronUp, SlidersHorizontal } from 'lucide-react'
import type { FillLevel, LaunchStage, ProjectType, TestingPhase } from '../launchData'
import {
  fillOptions,
  miniappStageOptions,
  projectTypeOptions,
  standaloneStageOptions,
  testingPhaseOptions,
} from '../launchData'
import { Select } from './ui'

export function DemoPanel({
  projectType,
  fill,
  stage,
  testingPhase,
  onProjectType,
  onFill,
  onStage,
  onTestingPhase,
}: {
  projectType: ProjectType
  fill: FillLevel
  stage: LaunchStage
  testingPhase: TestingPhase
  onProjectType: (value: ProjectType) => void
  onFill: (value: FillLevel) => void
  onStage: (value: LaunchStage) => void
  onTestingPhase: (value: TestingPhase) => void
}) {
  const [open, setOpen] = useState(true)
  const stageOptions = projectType === 'standalone' ? standaloneStageOptions : miniappStageOptions
  const showFill = stage === 'setup'
  const showTestingPhase =
    (projectType === 'standalone' && stage === 'testing') ||
    (projectType === 'miniapp' && stage === 'preview')

  return (
    <div className="fixed right-6 bottom-6 z-[60] w-[280px] rounded-xl border border-gray-200 bg-white/95 shadow-lg backdrop-blur-sm">
      <button
        type="button"
        className="flex w-full cursor-pointer items-center gap-2 px-3 py-2.5 text-left"
        onClick={() => setOpen((value) => !value)}
      >
        <SlidersHorizontal className="size-4 shrink-0 text-gray-500" />
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-medium text-gray-800">Демо-состояние</span>
          <span className="block truncate text-[11px] text-gray-500">Техническая панель</span>
        </span>
        {open ? <ChevronUp className="size-4 text-gray-400" /> : <ChevronDown className="size-4 text-gray-400" />}
      </button>

      {open && (
        <div className="space-y-3 border-t border-gray-100 px-3 py-3">
          <Field label="Тип проекта">
            <Select
              sizeVariant="sm"
              value={projectType}
              onChange={(event) => onProjectType(event.target.value as ProjectType)}
            >
              {projectTypeOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </Select>
          </Field>

          <Field label="Этап запуска">
            <Select
              sizeVariant="sm"
              value={stage}
              onChange={(event) => onStage(event.target.value as LaunchStage)}
            >
              {stageOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </Select>
          </Field>

          {showFill && (
            <Field label="Заполнение чек-листа">
              <Select
                sizeVariant="sm"
                value={fill}
                onChange={(event) => onFill(event.target.value as FillLevel)}
              >
                {fillOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </Select>
            </Field>
          )}

          {showTestingPhase && (
            <Field label="Фаза теста">
              <Select
                sizeVariant="sm"
                value={testingPhase}
                onChange={(event) => onTestingPhase(event.target.value as TestingPhase)}
              >
                {testingPhaseOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </Select>
            </Field>
          )}
        </div>
      )}
    </div>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] font-medium text-gray-500">{label}</span>
      {children}
    </label>
  )
}
