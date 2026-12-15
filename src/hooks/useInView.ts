import { useEffect, useRef, useState } from 'react'

export function useInView<T extends HTMLElement>(margin = '200px') {
  const ref = useRef<T>(null)
  const [visible, setVisible] = useState(false)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting)
      if (entry.isIntersecting) setSeen(true)
    }, { rootMargin: margin })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [margin])
  // `seen` stays true once the element has entered the viewport, so heavy
  // children (WebGL canvases) can stay mounted and just pause via `visible`.
  return { ref, visible, seen }
}
