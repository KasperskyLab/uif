import { useMemo } from 'react'
import { v4 as generateId } from 'uuid'

import { TableRecord } from '../../types'

import {
  TablePreset,
  TablePresetDraft,
  TablePresetsProp,
  TableView
} from './types'

const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value))

export class PresetsLocalStorage<T extends TableRecord = TableRecord> {
  storageKey: string
  basePresets?: TablePreset<T>[]
  baseViews?: TableView<T>[]
  presets?: TablePreset<T>[]
  presetId?: string
  views?: TableView<T>[]
  viewId?: string

  constructor (storageKey: string, params: { presets?: TablePreset<T>[], views?: TableView<T>[] }) {
    this.storageKey = `${storageKey}:presets` // not_a_secret
    this.basePresets = params.presets
    this.baseViews = params.views
    this.restore()
  }

  private restore (): void {
    const saved = localStorage.getItem(this.storageKey)

    if (saved) {
      try {
        const state = JSON.parse(saved) as {
          presets?: TablePreset<T>[],
          presetId?: string,
          views?: TableView<T>[],
          viewId?: string
        }
        this.presets = state.presets
        this.presetId = state.presetId
        this.views = state.views
        this.viewId = state.viewId
        return
      } catch {
        // init with base presets
      }
    }

    this.views = this.baseViews
    this.presets = this.basePresets

    this.persist()
  }

  private persist (): void {
    localStorage.setItem(this.storageKey, JSON.stringify({
      presets: this.presets,
      presetId: this.presetId,
      views: this.views,
      viewId: this.viewId
    }))
  }

  async onCreatePreset (preset: TablePresetDraft<T>, viewId?: string): Promise<TablePreset<T>> {
    const created: TablePreset<T> = { ...clone(preset), id: generateId() }

    if (viewId) {
      const view = this.views?.find(item => item.id === viewId)
      view?.presets.push(created)
    } else {
      this.presets = [...(this.presets ?? []), created]
    }

    this.persist()

    return created
  }

  async onDeletePreset (preset: TablePreset<T>): Promise<void> {
    this.presets = this.presets?.filter(item => item.id !== preset.id)
    this.views?.forEach(view => {
      view.presets = view.presets.filter(item => item.id !== preset.id)
    })
    this.persist()
  }

  async onUpdatePreset (preset: TablePreset<T>): Promise<TablePreset<T>> {
    const updated = clone(preset)
    this.presets = this.presets?.map(item => item.id === updated.id ? updated : item)
    this.views?.forEach(view => {
      view.presets = view.presets.map(item => item.id === updated.id ? updated : item)
    })
    this.persist()

    return updated
  }

  async onPresetSelected (id: string): Promise<void> {
    this.presetId = id
    this.persist()
  }

  async onViewSelected (id: string): Promise<void> {
    this.viewId = id
    this.persist()
  }

  getProp (): TablePresetsProp<T> {
    return {
      onCreatePreset: this.onCreatePreset.bind(this),
      onDeletePreset: this.onDeletePreset.bind(this),
      onUpdatePreset: this.onUpdatePreset.bind(this),
      onPresetSelected: this.onPresetSelected.bind(this),
      onViewSelected: this.onViewSelected.bind(this),
      presetId: this.presetId,
      presets: this.presets,
      viewId: this.viewId,
      views: this.views
    }
  }
}

export function usePresetsLocalStorage<T extends TableRecord = TableRecord> (
  storageKey: string,
  params: {
    presets?: TablePreset<T>[],
    views?: TableView<T>[]
  }
): TablePresetsProp<T> {
  return useMemo(
    () => new PresetsLocalStorage(storageKey, params).getProp(),
    [storageKey, params.presets, params.views]
  )
}