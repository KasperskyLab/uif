let openModals = 0

export const trackOpenModal = (): (() => void) => {
  openModals += 1

  return () => {
    openModals = Math.max(0, openModals - 1)
  }
}

export const hasOpenModal = (): boolean => openModals > 0
