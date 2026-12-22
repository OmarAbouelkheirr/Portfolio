import { useRef, type PointerEvent } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'

const MAX_TILT = 6 // degrees

// Hero portrait: tilts toward the mouse and drifts slightly on scroll.
export function HeroPhoto({ alt }: { alt: string }) {
  const reduceMotion = useReducedMotion()
  const ref = useRef<HTMLElement | null>(null)

  const { scrollY } = useScroll()
  const parallaxY = useTransform(scrollY, [0, 700], [0, 70])

  const pointerX = useMotionValue(0.5)
  const pointerY = useMotionValue(0.5)
  const spring = { stiffness: 150, damping: 18, mass: 0.4 }
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-MAX_TILT, MAX_TILT]), spring)
  const rotateX = useSpring(useTransform(pointerY, [0, 1], [MAX_TILT, -MAX_TILT]), spring)
  const glareX = useTransform(pointerX, (value) => `${value * 100}%`)
  const glareY = useTransform(pointerY, (value) => `${value * 100}%`)
  const glare = useMotionTemplate`radial-gradient(420px circle at ${glareX} ${glareY}, rgba(255, 255, 255, 0.14), transparent 60%)`

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType !== 'mouse' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    pointerX.set((event.clientX - rect.left) / rect.width)
    pointerY.set((event.clientY - rect.top) / rect.height)
  }

  const resetTilt = () => {
    pointerX.set(0.5)
    pointerY.set(0.5)
  }

  return (
    <motion.div className="dark-hero-photo-wrap" style={reduceMotion ? undefined : { y: parallaxY }}>
      <motion.figure
        ref={ref}
        className="dark-hero-photo"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        style={reduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      >
        <picture>
          {/* Photo is hidden on mobile; a blank source stops the browser from downloading it there. */}
          <source media="(max-width: 860px)" srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" />
          <img
            src="/images/omar.webp"
            alt={alt}
            width={512}
            height={640}
            fetchPriority="high"
          />
        </picture>
        {reduceMotion ? null : <motion.span className="dark-hero-photo-glare" style={{ background: glare }} aria-hidden="true" />}
      </motion.figure>
    </motion.div>
  )
}
