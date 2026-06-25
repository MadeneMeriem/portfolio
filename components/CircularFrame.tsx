import React from 'react'
import Image from 'next/image'

export default function CircularFrame() {
  return (
    <div className="relative w-full max-w-sm mx-auto aspect-square flex items-center justify-center">
      <div className="group relative w-64 h-64 sm:w-72 sm:h-72 transition-transform duration-500 hover:scale-105">
        <div className="absolute inset-0 rounded-full border-4 border-red-600/30 shadow-[0_0_0_1px_rgba(220,38,38,0.2)] transition-all duration-500 group-hover:border-red-500/80 group-hover:shadow-[0_0_0_30px_rgba(220,38,38,0.18)]" />

        <div className="relative w-full h-full rounded-full overflow-hidden bg-slate-100 dark:bg-slate-900 border-2 border-white/80 shadow-2xl transition-transform duration-500 group-hover:scale-105">
          <Image
            src="/profile.jpg"
            alt="Meriem Madene"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 180px, 240px"
          />
        </div>
      </div>
    </div>
  )
}
