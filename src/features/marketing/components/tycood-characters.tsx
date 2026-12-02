/**
 * Custom illustrated human characters in Tycood's Teal, Mint & White brand palette
 * with gentle compositor-only CSS animations.
 */

export function CommuterCharacter() {
  return (
    <div aria-hidden="true" className="relative flex items-center justify-center">
      <div className="animate-tycood-bob relative w-44 sm:w-48">
        <svg viewBox="0 0 200 210" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-full">
          {/* Ground shadow */}
          <ellipse cx="100" cy="196" rx="56" ry="8" fill="#0D5C5B" fillOpacity="0.14" />
          {/* Floating pin */}
          <g className="animate-tycood-float">
            <path
              d="M158 32C150.268 32 144 38.268 144 46C144 56.5 158 70 158 70C158 70 172 56.5 172 46C172 38.268 165.732 32 158 32Z"
              fill="#0D5C5B"
            />
            <circle cx="158" cy="46" r="5" fill="#9CE3DA" />
          </g>
          {/* Legs */}
          <rect x="78" y="138" width="16" height="50" rx="8" fill="#0B1F1E" />
          <rect x="104" y="138" width="16" height="50" rx="8" fill="#0B1F1E" />
          {/* Shoes */}
          <rect x="74" y="182" width="24" height="10" rx="5" fill="#1E8C84" />
          <rect x="102" y="182" width="24" height="10" rx="5" fill="#1E8C84" />
          {/* Torso / Teal Jacket */}
          <rect x="70" y="76" width="58" height="68" rx="20" fill="#1E8C84" />
          <path d="M92 76H106V144H92V76Z" fill="#0D5C5B" />
          {/* Left waving arm */}
          <g className="animate-tycood-wave">
            <path
              d="M72 90C54 88 44 74 42 58"
              stroke="#1E8C84"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <circle cx="41" cy="54" r="7" fill="#F2C6A0" />
          </g>
          {/* Right arm holding smartphone */}
          <path
            d="M124 94C136 102 140 112 136 122"
            stroke="#0D5C5B"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <rect x="130" y="106" width="16" height="26" rx="4" fill="#0B1F1E" />
          <rect x="133" y="110" width="10" height="18" rx="2" fill="#9CE3DA" />
          {/* Neck & Head */}
          <rect x="92" y="64" width="14" height="14" rx="5" fill="#F2C6A0" />
          <circle cx="99" cy="48" r="20" fill="#F2C6A0" />
          {/* Hair */}
          <path
            d="M79 44C79 31 89 24 101 24C112 24 119 32 119 42C112 37 96 36 79 44Z"
            fill="#0B1F1E"
          />
          {/* Smile & Eyes */}
          <circle cx="92" cy="48" r="2" fill="#0B1F1E" />
          <circle cx="106" cy="48" r="2" fill="#0B1F1E" />
          <path d="M94 56C97 59 102 59 105 56" stroke="#0B1F1E" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}

export function PartnerDriverCharacter() {
  return (
    <div aria-hidden="true" className="relative flex items-center justify-center">
      <div className="animate-tycood-bob relative w-40 sm:w-44">
        <svg viewBox="0 0 190 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-full">
          <ellipse cx="95" cy="176" rx="52" ry="8" fill="#041818" fillOpacity="0.35" />
          {/* Uniform Body */}
          <rect x="64" y="84" width="62" height="72" rx="22" fill="#FFFFFF" />
          <path d="M64 114H126V156H64V114Z" fill="#0D5C5B" />
          {/* Lanyard badge */}
          <rect x="86" y="120" width="18" height="22" rx="4" fill="#9CE3DA" />
          {/* Waving / greeting hand */}
          <g className="animate-tycood-wave">
            <path
              d="M66 96C48 92 40 78 38 62"
              stroke="#FFFFFF"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <circle cx="38" cy="58" r="7" fill="#EBB98E" />
          </g>
          {/* Right arm with wrench/key */}
          <path
            d="M124 98C138 104 146 116 142 130"
            stroke="#FFFFFF"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <circle cx="141" cy="133" r="7" fill="#EBB98E" />
          {/* Head */}
          <rect x="88" y="72" width="14" height="14" rx="5" fill="#EBB98E" />
          <circle cx="95" cy="54" r="21" fill="#EBB98E" />
          {/* Teal Cap */}
          <path d="M74 47C74 33 84 26 96 26C108 26 116 34 116 47H74Z" fill="#1E8C84" />
          <rect x="74" y="44" width="52" height="6" rx="3" fill="#0D5C5B" />
          {/* Smile & Eyes */}
          <circle cx="88" cy="56" r="2.2" fill="#0B1F1E" />
          <circle cx="102" cy="56" r="2.2" fill="#0B1F1E" />
          <path d="M89 64C93 67 98 67 102 64" stroke="#0B1F1E" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}

export function SupportAdvisorCharacter() {
  return (
    <div aria-hidden="true" className="relative flex items-center justify-center">
      <div className="animate-tycood-bob relative w-36 sm:w-40">
        <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-full">
          <circle cx="90" cy="90" r="78" fill="#E8F6F4" />
          <circle cx="90" cy="90" r="62" fill="#FFFFFF" stroke="#9CE3DA" strokeWidth="2" />
          {/* Shoulders / Polo */}
          <path
            d="M46 146C50 118 68 106 90 106C112 106 130 118 134 146H46Z"
            fill="#0D5C5B"
          />
          <path d="M80 106L90 122L100 106H80Z" fill="#FFFFFF" />
          {/* Neck & Head */}
          <rect x="83" y="92" width="14" height="16" rx="5" fill="#F2C6A0" />
          <circle cx="90" cy="72" r="22" fill="#F2C6A0" />
          {/* Hair */}
          <path
            d="M68 68C68 53 78 46 91 46C104 46 112 54 112 66C102 60 84 60 68 68Z"
            fill="#0B1F1E"
          />
          {/* Headset band & mic */}
          <path
            d="M66 72C66 54 77 44 90 44C103 44 114 54 114 72"
            stroke="#1E8C84"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <rect x="61" y="66" width="8" height="16" rx="4" fill="#0D5C5B" />
          <rect x="111" y="66" width="8" height="16" rx="4" fill="#0D5C5B" />
          <path d="M114 80C114 86 106 90 96 90" stroke="#0B1F1E" strokeWidth="2.5" strokeLinecap="round" />
          {/* Eyes & Smile */}
          <circle cx="83" cy="73" r="2.2" fill="#0B1F1E" />
          <circle cx="97" cy="73" r="2.2" fill="#0B1F1E" />
          <path d="M84 82C88 85 93 85 96 82" stroke="#0B1F1E" strokeWidth="2.2" strokeLinecap="round" />
          {/* Live call signal badge */}
          <g className="animate-tycood-float">
            <circle cx="142" cy="44" r="14" fill="#1E8C84" />
            <path
              d="M137 44C137 41 139 39 142 39M146 49C144 50 140 48 138 46"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
