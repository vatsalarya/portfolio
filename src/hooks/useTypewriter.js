import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/**
 * Types each word out, holds it, deletes it, then moves to the next.
 * `words` must be a stable reference (declare it outside the component).
 * With reduced motion enabled, the first word is shown without animation.
 */
export function useTypewriter(words, { typeDelay = 90, deleteDelay = 60, holdDelay = 1500 } = {}) {
  const reducedMotion = usePrefersReducedMotion()
  const [text, setText] = useState('')

  useEffect(() => {
    if (reducedMotion) return undefined

    let wordIndex = 0
    let length = 0
    let deleting = false
    let timer

    const tick = () => {
      const word = words[wordIndex]
      length += deleting ? -1 : 1
      setText(word.slice(0, length))

      let delay = deleting ? deleteDelay : typeDelay
      if (!deleting && length === word.length) {
        deleting = true
        delay = holdDelay
      } else if (deleting && length === 0) {
        deleting = false
        wordIndex = (wordIndex + 1) % words.length
        delay = typeDelay
      }
      timer = setTimeout(tick, delay)
    }

    timer = setTimeout(tick, typeDelay)
    return () => clearTimeout(timer)
  }, [words, typeDelay, deleteDelay, holdDelay, reducedMotion])

  return reducedMotion ? words[0] : text
}
