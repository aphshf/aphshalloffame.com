'use client'
import { useState } from 'react'

export default function BioPhoto({ src, alt }: { src: string; alt: string }) {
  const [broken, setBroken] = useState(false)
  if (broken) return <div className="bio-photo no-photo">☆</div>
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="bio-photo" src={src} alt={alt} onError={() => setBroken(true)} />
}
