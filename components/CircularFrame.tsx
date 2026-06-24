import React from 'react'
import { Lock } from 'lucide-react'
import Image from 'next/image'

export default function CircularFrame() {
  return (
    <div className="relative w-full max-w-sm mx-auto aspect-square flex items-center justify-center">
      {/* Outer decorative elements */}
      <div className="absolute -top-8 -left-12 text-amber-800 text-2xl opacity-40">+</div>
      <div className="absolute -top-4 right-0 text-amber-800 text-xs opacity-50">.....</div>
      <div className="absolute bottom-12 -right-8 text-amber-800 text-sm opacity-40">:</div>

      {/* Main circular frame with rings */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 300 300"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer decorative ring */}
        <circle
          cx="150"
          cy="150"
          r="145"
          fill="none"
          stroke="#7A1128"
          strokeWidth="2"
          opacity="0.4"
        />
        {/* Middle ring */}
        <circle
          cx="150"
          cy="150"
          r="120"
          fill="none"
          stroke="#7A1128"
          strokeWidth="2"
          opacity="0.6"
        />
        {/* Inner ring */}
        <circle
          cx="150"
          cy="150"
          r="95"
          fill="none"
          stroke="#7A1128"
          strokeWidth="2.5"
          opacity="0.8"
        />

        {/* Decorative dots on rings */}
        <circle cx="150" cy="20" r="5" fill="#7A1128" />
        <circle cx="265" cy="150" r="5" fill="#7A1128" />
        <circle cx="150" cy="280" r="3" fill="#7A1128" opacity="0.6" />

        {/* Hexagon elements */}
        <g opacity="0.7">
          {/* Top hexagon */}
          <path
            d="M 230 110 L 250 130 L 250 170 L 230 190 L 210 170 L 210 130 Z"
            fill="none"
            stroke="#7A1128"
            strokeWidth="2"
          />
        </g>

        {/* Connecting lines */}
        <line x1="150" y1="95" x2="150" y2="30" stroke="#7A1128" strokeWidth="1" opacity="0.4" />
        <line x1="220" y1="150" x2="275" y2="150" stroke="#7A1128" strokeWidth="1" opacity="0.4" />
      </svg>

      {/* Center photo frame */}
      <div className="absolute inset-20 bg-gray-100 dark:bg-gray-800 rounded-full border-2 border-gray-300 dark:border-gray-600 flex items-center justify-center overflow-hidden flex-shrink-0">
        <Image
          src="/profile.jpg"
          alt="Meriem Madene"
          fill
          className="object-cover"
          priority
          sizes="(max-width: 768px) 100px, 150px"
        />
      </div>

      {/* Lock icon hexagon on the right */}
      <div className="absolute right-12 bottom-20">
        <div className="relative">
          <svg
            width="50"
            height="50"
            viewBox="0 0 50 50"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M 25 5 L 40 12 L 40 25 L 40 38 L 25 45 L 10 38 L 10 25 L 10 12 Z"
              fill="none"
              stroke="#7A1128"
              strokeWidth="1.5"
              opacity="0.6"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <Lock size={20} className="text-amber-800" />
          </div>
        </div>
      </div>
    </div>
  )
}
