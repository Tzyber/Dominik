export function useSpotlight (): {
  onPointerMove: (event: MouseEvent) => void
  } {
  const onPointerMove = (event: MouseEvent): void => {
    const target = event.currentTarget as HTMLElement | null
    if (!target) return
    const rect = target.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    target.style.setProperty('--mx', `${x.toFixed(1)}px`)
    target.style.setProperty('--my', `${y.toFixed(1)}px`)
  }

  return { onPointerMove }
}
