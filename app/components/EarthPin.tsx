export default function EarthPin({ className = '' }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/earth-pin-logo.png"
      alt="On The Map logo"
      className={`mix-blend-multiply ${className}`}
    />
  )
}
