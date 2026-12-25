export function HeroIllustration() {
  return (
    <div className="relative w-full aspect-[5/4] select-none">
      {/* glow */}
      <div className="absolute inset-[10%] rounded-full bg-[#FFD600]/10 blur-3xl" />
      <svg viewBox="0 0 720 580" className="relative w-full h-full" role="img" aria-label="Illustration of NN Bill connecting billing, inventory, sales and customers in one platform">
        <defs>
          <linearGradient id="yg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD600" />
            <stop offset="100%" stopColor="#FFB800" />
          </linearGradient>
          <filter id="softShadow" x="-10%" y="-10%" width="130%" height="140%">
            <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#000" floodOpacity="0.35" />
          </filter>
          <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#FFFFFF" strokeOpacity="0.04" strokeWidth="1"/>
          </pattern>
        </defs>

        {/* orbit rings */}
        <ellipse cx="360" cy="300" rx="290" ry="210" fill="none" stroke="#FFD600" strokeOpacity="0.12" strokeWidth="1" strokeDasharray="6 10" />
        <ellipse cx="360" cy="300" rx="210" ry="150" fill="none" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" />
        <circle cx="360" cy="300" r="120" fill="none" stroke="#FFD600" strokeOpacity="0.12" strokeWidth="1" />

        {/* connector lines */}
        <g stroke="#FFD600" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="5 6">
          <line x1="360" y1="300" x2="130" y2="140" />
          <line x1="360" y1="300" x2="590" y2="130" />
          <line x1="360" y1="300" x2="120" y2="430" />
          <line x1="360" y1="300" x2="600" y2="440" />
          <line x1="360" y1="300" x2="360" y2="90" />
        </g>
        {/* accent dots on lines */}
        <g fill="#FFD600">
          <circle cx="245" cy="220" r="3" opacity="0.8" />
          <circle cx="475" cy="215" r="3" opacity="0.8" />
          <circle cx="240" cy="365" r="3" opacity="0.8" />
          <circle cx="480" cy="370" r="3" opacity="0.8" />
          <circle cx="360" cy="195" r="3" opacity="0.8" />
        </g>

        {/* central dashboard */}
        <g filter="url(#softShadow)">
          <rect x="250" y="210" width="220" height="180" rx="14" fill="#111111" stroke="#FFD600" strokeWidth="1.5" />
          <rect x="250" y="210" width="220" height="180" rx="14" fill="url(#grid)" />
          <rect x="250" y="210" width="220" height="38" rx="14" fill="#191919" />
          <rect x="250" y="234" width="220" height="14" fill="#191919" />
          <image href="/assets/faviconlogo.jpeg" x="276" y="215" width="28" height="28" preserveAspectRatio="xMidYMid meet" />
          <circle cx="448" cy="229" r="4" fill="#3D3D3D" />
          <circle cx="436" cy="229" r="4" fill="#3D3D3D" />
          {/* chart */}
          <polyline points="275,355 305,330 335,342 365,305 395,318 425,285 450,295" fill="none" stroke="#FFD600" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="275,355 305,330 335,342 365,305 395,318 425,285 450,295 450,365 275,365" fill="#FFD600" fillOpacity="0.08" />
          <g fill="#A3A3A3" fontFamily="Manrope, Arial" fontSize="9">
            <text x="272" y="272">REVENUE OVERVIEW</text>
          </g>
          <text x="272" y="298" fontFamily="Space Grotesk, Arial" fontSize="22" fontWeight="700" fill="#FFFFFF">₹84,200</text>
          <g transform="translate(400,272)">
            <rect width="52" height="20" rx="10" fill="#FFD600" fillOpacity="0.15" />
            <text x="26" y="14" fontFamily="Manrope, Arial" fontSize="9" fontWeight="700" fill="#FFD600" textAnchor="middle">+18.4%</text>
          </g>
          {/* mini bars */}
          <g transform="translate(272,362)">
            <rect x="0" y="8" width="10" height="16" rx="2" fill="#2A2A2A" />
            <rect x="16" y="2" width="10" height="22" rx="2" fill="#2A2A2A" />
            <rect x="32" y="6" width="10" height="18" rx="2" fill="#FFD600" />
            <rect x="48" y="0" width="10" height="24" rx="2" fill="#2A2A2A" />
            <rect x="64" y="5" width="10" height="19" rx="2" fill="#2A2A2A" />
          </g>
        </g>

        {/* Invoice card - top left */}
        <g className="float-y" style={{ transformOrigin: '130px 130px' }}>
          <g filter="url(#softShadow)">
            <rect x="40" y="70" width="170" height="130" rx="10" fill="#F5F5F0" />
            <rect x="40" y="70" width="170" height="28" rx="10" fill="#FFD600" />
            <rect x="40" y="88" width="170" height="10" fill="#FFD600" />
            <text x="58" y="89" fontFamily="Space Grotesk, Arial" fontSize="10" fontWeight="700" fill="#080808" letterSpacing="1.5">INVOICE</text>
            <text x="170" y="89" fontFamily="Manrope, Arial" fontSize="9" fill="#080808" textAnchor="end">#1042</text>
            <line x1="58" y1="120" x2="192" y2="120" stroke="#D0D0C8" strokeWidth="1" />
            <line x1="58" y1="138" x2="160" y2="138" stroke="#D0D0C8" strokeWidth="1" />
            <line x1="58" y1="156" x2="140" y2="156" stroke="#D0D0C8" strokeWidth="1" />
            <text x="58" y="116" fontFamily="Manrope, Arial" fontSize="8" fill="#666">Item A ................  ₹420</text>
            <text x="58" y="134" fontFamily="Manrope, Arial" fontSize="8" fill="#666">Item B ................  ₹280</text>
            <text x="58" y="152" fontFamily="Manrope, Arial" fontSize="8" fill="#666">Item C ................  ₹150</text>
            <text x="58" y="182" fontFamily="Space Grotesk, Arial" fontSize="11" fontWeight="700" fill="#080808">TOTAL  ₹850</text>
            <circle cx="182" cy="175" r="14" fill="#080808" />
            <path d="M176 175 L180 179 L188 170" stroke="#FFD600" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
        </g>

        {/* Sales chart card - top right */}
        <g className="float-y-2" style={{ transformOrigin: '590px 130px' }}>
          <g filter="url(#softShadow)">
            <rect x="510" y="60" width="170" height="130" rx="10" fill="#111111" stroke="#2A2A2A" strokeWidth="1" />
            <text x="528" y="88" fontFamily="Manrope, Arial" fontSize="9" fill="#A3A3A3" letterSpacing="1">SALES THIS WEEK</text>
            <g transform="translate(528,100)">
              <rect x="0" y="30" width="18" height="40" rx="3" fill="#2A2A2A" />
              <rect x="24" y="18" width="18" height="52" rx="3" fill="#2A2A2A" />
              <rect x="48" y="8" width="18" height="62" rx="3" fill="#FFD600" />
              <rect x="72" y="24" width="18" height="46" rx="3" fill="#2A2A2A" />
              <rect x="96" y="14" width="18" height="56" rx="3" fill="#3A3A3A" />
              <rect x="120" y="28" width="18" height="42" rx="3" fill="#2A2A2A" />
            </g>
            <text x="528" y="178" fontFamily="Space Grotesk, Arial" fontSize="10" fontWeight="700" fill="#FFFFFF">+24% </text>
            <text x="562" y="178" fontFamily="Manrope, Arial" fontSize="9" fill="#A3A3A3">vs last week</text>
          </g>
        </g>

        {/* Inventory card - bottom left */}
        <g className="float-y-3" style={{ transformOrigin: '120px 430px' }}>
          <g filter="url(#softShadow)">
            <rect x="30" y="370" width="175" height="120" rx="10" fill="#111111" stroke="#2A2A2A" strokeWidth="1" />
            <text x="48" y="398" fontFamily="Manrope, Arial" fontSize="9" fill="#A3A3A3" letterSpacing="1">INVENTORY</text>
            <g transform="translate(48,412)">
              <rect width="140" height="28" rx="5" fill="#191919" />
              <rect x="8" y="7" width="14" height="14" rx="3" fill="#FFD600" fillOpacity="0.2" stroke="#FFD600" strokeWidth="1" />
              <text x="30" y="18" fontFamily="Manrope, Arial" fontSize="9" fill="#FFFFFF">Product A</text>
              <text x="128" y="18" fontFamily="Space Grotesk, Arial" fontSize="9" fontWeight="700" fill="#FFD600" textAnchor="end">128</text>
            </g>
            <g transform="translate(48,446)">
              <rect width="140" height="28" rx="5" fill="#191919" />
              <rect x="8" y="7" width="14" height="14" rx="3" fill="#FFFFFF" fillOpacity="0.06" stroke="#555" strokeWidth="1" />
              <text x="30" y="18" fontFamily="Manrope, Arial" fontSize="9" fill="#FFFFFF">Product B</text>
              <text x="128" y="18" fontFamily="Space Grotesk, Arial" fontSize="9" fontWeight="700" fill="#A3A3A3" textAnchor="end">54</text>
            </g>
          </g>
        </g>

        {/* Customer/order card - bottom right */}
        <g className="float-y" style={{ transformOrigin: '600px 440px', animationDelay: '0.8s' }}>
          <g filter="url(#softShadow)">
            <rect x="510" y="390" width="175" height="115" rx="10" fill="#F5F5F0" />
            <text x="528" y="418" fontFamily="Manrope, Arial" fontSize="9" fill="#666" letterSpacing="1">NEW ORDER</text>
            <circle cx="548" cy="448" r="16" fill="#FFD600" />
            <text x="548" y="453" fontFamily="Space Grotesk, Arial" fontSize="12" fontWeight="700" fill="#080808" textAnchor="middle">A</text>
            <text x="572" y="444" fontFamily="Space Grotesk, Arial" fontSize="11" fontWeight="700" fill="#080808">Aarav S.</text>
            <text x="572" y="458" fontFamily="Manrope, Arial" fontSize="9" fill="#666">2 items • ₹1,240</text>
            <g transform="translate(528,472)">
              <rect width="72" height="22" rx="11" fill="#080808" />
              <text x="36" y="14" fontFamily="Manrope, Arial" fontSize="8" fontWeight="700" fill="#FFD600" textAnchor="middle">PAID</text>
            </g>
            <g transform="translate(606,472)">
              <rect width="62" height="22" rx="11" fill="#EAEAE4" />
              <text x="31" y="14" fontFamily="Manrope, Arial" fontSize="8" fontWeight="700" fill="#666" textAnchor="middle">RECEIPT</text>
            </g>
          </g>
        </g>

        {/* Top tag */}
        <g className="float-y-2" style={{ transformOrigin: '360px 80px', animationDelay: '0.4s' }}>
          <g filter="url(#softShadow)">
            <rect x="292" y="40" width="136" height="44" rx="22" fill="#FFD600" />
            <circle cx="314" cy="62" r="6" fill="#080808" fillOpacity="0.15" />
            <circle cx="314" cy="62" r="3" fill="#080808" />
            <text x="330" y="67" fontFamily="Space Grotesk, Arial" fontSize="12" fontWeight="700" fill="#080808" letterSpacing="1">ONE SYSTEM</text>
          </g>
        </g>

        {/* decorative sparks */}
        <g fill="#FFD600">
          <rect x="110" y="300" width="12" height="2" rx="1" opacity="0.5" />
          <rect x="115" y="295" width="2" height="12" rx="1" opacity="0.5" />
          <rect x="620" y="290" width="10" height="2" rx="1" opacity="0.4" />
          <rect x="624" y="286" width="2" height="10" rx="1" opacity="0.4" />
          <circle cx="520" cy="510" r="3" opacity="0.3" />
          <circle cx="170" y="520" r="2" fill="#FFFFFF" opacity="0.25" />
        </g>
      </svg>
    </div>
  )
}
