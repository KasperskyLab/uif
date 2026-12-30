import { TableRecord } from '../../../types'

export const getSubtreeKeys = <T extends TableRecord>(
  row: T,
  isRowDisabled?: (key: string) => boolean
): string[] => {
  const keys: string[] = []

  const visit = (node: T) => {
    keys.push(node.key)
    if (isRowDisabled?.(node.key)) return
    (node.children as T[])?.forEach(visit)
  }

  visit(row)
  return keys
}

const findRowWithPath = <T extends TableRecord>(rows: T[], key: string): { row: T, parents: T[] } | null => {
  const path: T[] = []

  const visit = (nodes: T[]): T | null => {
    for (const node of nodes) {
      if (node.key === key) return node

      if (node.children?.length) {
        path.push(node)
        const found = visit(node.children as T[])
        if (found) return found
        path.pop()
      }
    }
    return null
  }
  const row = visit(rows)

  return row ? { row, parents: [...path] } : null
}

export const getCascadeItems = <T extends TableRecord>(
  rows: T[],
  rowKey: string,
  isSelected: boolean,
  selectedRowKeys: string[],
  isRowDisabled?: (key: string) => boolean
): { key: string, isSelected: boolean }[] => {
  const found = findRowWithPath(rows, rowKey)
  if (!found) return []

  const subtreeKeys = getSubtreeKeys(found.row, isRowDisabled)
  const items = subtreeKeys.map(key => ({ key, isSelected }))

  if (!isSelected) {
    found.parents.forEach(parent => items.push({ key: parent.key, isSelected }))
    return items
  }

  const nextChecked = new Set([...selectedRowKeys, ...subtreeKeys])

  for (const parent of [...found.parents].reverse()) {
    const covered = parent.children?.every(child => isRowDisabled?.(child.key) || nextChecked.has(child.key)) ?? true
    if (!covered) break

    items.push({ key: parent.key, isSelected: true })
    nextChecked.add(parent.key)
  }

  return items
}
