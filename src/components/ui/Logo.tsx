import { LOGO_URL } from '../../config/images'

interface LogoProps {
  className?: string
  variant?: 'full' | 'mark'
}

export function Logo({ className = 'h-16 w-auto object-contain', variant = 'full' }: LogoProps) {
  return (
    <img
      alt="Meldies Designer Jewellery"
      className={className}
      src={LOGO_URL}
      onError={(e) => {
        const img = e.currentTarget
        if (!img.dataset.fallback) {
          img.dataset.fallback = '1'
          img.src = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqN0yRp5gFBJUl4A9yHukLl7R_oTFv8Xq5-SjUTNBpgyJGCB864z8Fz_r1Ey-NfoehdShtMFcBqBn_8kXDANFDYGygpKBfRY5rSZEPnEUT_Q_L2IGr9zfkyrr2PgcNjQCSMEvmChLVIF-CHbF6ApKFWh-Wfy1O2-nWRrRXg_A9D6O9Iz1BV56nqYmGFtQMO_SEeF0lbL_TcYkXd8fKtuJOIs1C8J0BHP63-izAoWrdb7p1fKpmGwswGoAcM-19JtGJrGik3y6_V8rH'
        }
      }}
      {...(variant === 'mark' ? { style: { maxHeight: '48px' } } : {})}
    />
  )
}
