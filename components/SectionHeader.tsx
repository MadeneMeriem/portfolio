import Image from 'next/image'

interface SectionHeaderProps {
  title: string
  subtitle?: string
}

export default function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-8 md:mb-12">
      <div className="flex items-center gap-3 md:gap-4">
        <Image
          src="/paw-print.png"
          alt="Paw print"
          width={24}
          height={24}
          className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0"
        />
        <h2 className="font-playfair text-2xl md:text-4xl font-bold text-gray-900 dark:text-white">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="mt-2 text-gray-600 dark:text-gray-400 text-sm md:text-base">
          {subtitle}
        </p>
      )}
    </div>
  )
}
