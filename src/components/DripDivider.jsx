export default function DripDivider() {
  return (
    <svg className="drip-divider" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="dripGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--green)" />
          <stop offset="35%" stopColor="var(--cyan)" />
          <stop offset="70%" stopColor="var(--magenta)" />
          <stop offset="100%" stopColor="var(--purple)" />
        </linearGradient>
      </defs>
      <path
        fill="url(#dripGrad)"
        opacity="0.85"
        d="M0,0 H1200 V12 q-30,34 -60,6 q-25,40 -50,4 q-40,30 -80,6 q-30,44 -60,8 q-35,26 -70,4 q-25,38 -50,6 q-45,30 -90,4 q-30,42 -60,8 q-35,24 -70,6 q-30,36 -60,4 q-40,30 -80,8 q-25,40 -50,4 q-45,28 -90,6 q-30,38 -60,6 q-35,28 -70,4 q-30,40 -60,8 q-45,24 -90,4 L0,12 Z"
      />
    </svg>
  )
}
