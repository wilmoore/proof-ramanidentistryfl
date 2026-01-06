interface LogoProps {
  variant?: 'light' | 'dark'
  className?: string
}

export function Logo({ variant = 'dark', className = '' }: LogoProps) {
  const textColor = variant === 'light' ? 'text-white' : 'text-primary'
  const iconBg = variant === 'light' ? 'bg-white' : 'bg-primary'
  const iconText = variant === 'light' ? 'text-primary' : 'text-white'

  return (
    <a
      href="https://www.ramanidentistryfl.com"
      className={`flex items-center gap-3 ${className}`}
      title="Link to Ramani Dentistry home page"
    >
      {/* Stylized R icon */}
      <div className={`${iconBg} w-12 h-12 rounded-lg flex items-center justify-center`}>
        <span className={`font-display text-2xl font-bold ${iconText}`}>R</span>
      </div>
      {/* Text */}
      <div className={`${textColor}`}>
        <div className="text-xl font-display font-bold tracking-wide">RAMANI</div>
        <div className="text-xs tracking-[0.3em] uppercase">Dentistry</div>
      </div>
    </a>
  )
}
