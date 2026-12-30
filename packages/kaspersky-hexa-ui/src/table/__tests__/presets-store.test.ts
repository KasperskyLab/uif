import { PresetsLocalStorage } from '../modules/Presets/presets-store'
import { TablePreset, TablePresetsProp, TableView } from '../modules/Presets/types'

const makePreset = (id: string, name = `preset-${id}`): TablePreset => ({
  id,
  name,
  system: true,
  settings: { columns: { fullname: { show: true, sortIndex: 0 } } }
})

const makeView = (id: string, presets: TablePreset[] = []): TableView => ({
  id,
  name: `view-${id}`,
  description: '',
  presets
})

describe('PresetsLocalStorage.getProp', () => {
  const p1 = makePreset('p1')
  const p2 = makePreset('p2')
  const storageKey = 'storage-key'
  const presetsStorageKey = `${storageKey}:presets`

  const getStorage = () => new PresetsLocalStorage(storageKey, { presets: [p1, p2] })

  const readStorage = (): Pick<TablePresetsProp, 'presetId' | 'presets' | 'viewId' | 'views'> =>
    JSON.parse(localStorage.getItem(presetsStorageKey)!)

  beforeEach(() => {
    localStorage.clear()
  })

  it('should return the full prop shape with a snapshot of the current state', () => {
    const presets = [p1]
    const views = [makeView('v1', [p2])]
    const store = new PresetsLocalStorage(storageKey, { presets, views })

    const prop = store.getProp()

    expect(prop.presets).toEqual(presets)
    expect(prop.views).toEqual(views)
    expect(prop.presetId).toBeUndefined()
    expect(prop.viewId).toBeUndefined()
    expect(typeof prop.onCreatePreset).toBe('function')
    expect(typeof prop.onDeletePreset).toBe('function')
    expect(typeof prop.onUpdatePreset).toBe('function')
    expect(typeof prop.onPresetSelected).toBe('function')
    expect(typeof prop.onViewSelected).toBe('function')
  })

  it('should restored state from localStorage', () => {
    const saved = {
      presets: [p1],
      presetId: p1.id,
      views: [makeView('v1')],
      viewId: 'v1'
    }
    localStorage.setItem(presetsStorageKey, JSON.stringify(saved))

    const store = new PresetsLocalStorage(storageKey, { presets: [makePreset('ignored')] })

    expect(store.getProp()).toMatchObject(saved)
  })

  it('should fall back to base presets when stored JSON is corrupt', () => {
    localStorage.setItem(presetsStorageKey, '{ not valid json')

    const presets = [p1]
    const store = new PresetsLocalStorage(storageKey, { presets })

    expect(store.getProp().presets).toEqual(presets)
  })

  it('should create a new preset', async () => {
    const store = getStorage()

    const created = await store.getProp().onCreatePreset({ name: 'new', settings: {} })

    expect(created.id).toBeDefined()
    expect(readStorage().presets).toContainEqual(created)
    expect(store.getProp().presets).toContainEqual(created)
  })

  it('should create a new preset for view', async () => {
    const view = makeView('v1', [p1])
    const store = new PresetsLocalStorage(storageKey, { views: [view] })

    const created = await store.getProp().onCreatePreset({ name: 'in-view', settings: {} }, 'v1')

    expect(readStorage().views![0].presets).toContainEqual(created)
    expect(store.getProp().views![0].presets).toContainEqual(created)
  })

  it('should delete preset', async () => {
    const store = getStorage()

    await store.getProp().onDeletePreset(p1)

    expect(store.presets).toEqual([p2])
    expect(readStorage().presets).toEqual([p2])
  })

  it('should delete preset for view', async () => {
    const views = [makeView('v1', [p1, p2])]
    const store = new PresetsLocalStorage(storageKey, { views })

    await store.getProp().onDeletePreset(p1)

    expect(store.views![0].presets).toEqual([p2])
    expect(store.getProp().views![0].presets).toEqual([p2])
  })

  it('should update preset', async () => {
    const store = getStorage()
    const updated: TablePreset = { ...p1, name: 'renamed' }

    const returned = await store.getProp().onUpdatePreset(updated)

    expect(returned).toEqual(updated)
    expect(readStorage().presets).toEqual([updated, p2])
    expect(store.getProp().presets).toEqual([updated, p2])
  })

  it('should update preset for view', async () => {
    const views = [makeView('v1', [p1, p2])]
    const store = new PresetsLocalStorage(storageKey, { views })

    const updated: TablePreset = { ...p1, name: 'renamed' }

    const returned = await store.getProp().onUpdatePreset(updated)

    expect(returned).toEqual(updated)
    expect(readStorage().views![0].presets).toEqual([updated, p2])
    expect(store.getProp().views![0].presets).toEqual([updated, p2])
  })

  it('should select preset', async () => {
    const store = getStorage()

    await store.getProp().onPresetSelected('p2')

    expect(store.presetId).toBe('p2')
    expect(readStorage().presetId).toBe('p2')
    expect(store.getProp().presetId).toBe('p2')
  })

  it('should select view', async () => {
    const store = new PresetsLocalStorage(storageKey, {
      views: [makeView('v1', [p1]), makeView('v2', [p2])]
    })

    await store.getProp().onViewSelected('v2')

    expect(store.viewId).toBe('v2')
    expect(readStorage().viewId).toBe('v2')
    expect(store.getProp().viewId).toBe('v2')
  })
})
