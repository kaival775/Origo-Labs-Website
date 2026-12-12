const panels = '.studio-card, .studio-card-light, .scroll-panel, .faq-item'

export function observePanels() {
  if (!window.IntersectionObserver) return
  const nodes = [...document.querySelectorAll(panels + ', main section:not(#overview) h2')]
    .filter(node => !node.parentElement.closest(panels))
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let observer
  function reset() {
    observer?.disconnect()
    for (const node of nodes) delete node.dataset.reveal
    if (reduced.matches) return

    // Delay entry until the edge has cleared the navigation or bottom browser bar.
    const inset = Math.min(84, Math.round(innerHeight * 0.09))
    observer = new IntersectionObserver(entries => {
      for (const {target, isIntersecting, boundingClientRect} of entries) {
        target.dataset.reveal = isIntersecting ? 'shown'
          : boundingClientRect.top < inset ? 'above' : 'below'
      }
    }, {rootMargin: '-' + inset + 'px 0px'})
    for (const node of nodes) observer.observe(node)
  }
  reset()
  reduced.addEventListener('change', reset)
  return () => {
    reduced.removeEventListener('change', reset)
    observer?.disconnect()
    for (const node of nodes) delete node.dataset.reveal
  }
}
