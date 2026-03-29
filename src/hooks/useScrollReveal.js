import { useEffect, useRef } from 'react'

export default function useScrollReveal(threshold = 0.12) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          el.querySelectorAll('.anim-up,.anim-left,.anim-right,.anim-scale,.anim-fade')
            .forEach(c => c.classList.add('vis'))
          el.classList.add('vis')
        }
      }),
      { threshold, rootMargin: '0px 0px -30px 0px' }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return ref
}
