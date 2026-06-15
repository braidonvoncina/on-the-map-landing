import Image from 'next/image'

export default function HeroIllustration({ className = '' }: { className?: string }) {
  return (
    <Image
      src="/hero-illustration.png"
      alt="Illustration of local business tools floating around a phone showing a map"
      width={480}
      height={460}
      className={className}
      priority
    />
  )
}
