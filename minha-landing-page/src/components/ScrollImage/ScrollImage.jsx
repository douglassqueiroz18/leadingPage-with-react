import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function ScrollImage({ src, alt }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], [-60, 60])

  return (
    <div ref={ref} style={{ overflow: 'hidden', height: '460px', width: '100%' }}>
      <motion.img src={src} alt={alt} style={{ y, width: '100%', height: '120%', objectFit: 'cover' }} />
    </div>
  )
}