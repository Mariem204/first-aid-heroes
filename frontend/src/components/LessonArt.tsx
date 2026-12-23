import type { ReactNode } from 'react'
import type { ColoringSheet, LessonIllustration } from '../data/coloring'

// Dessins originaux au trait, dans un cadre de 300 x 390 (zone utile : y de 65 à 345).

function Face({ x, y, mouth = 'smile', girl = false }: { x: number; y: number; mouth?: 'smile' | 'open' | 'none'; girl?: boolean }) {
  return <g transform={`translate(${x} ${y})`}>
    <circle r="42" />
    <path d={girl ? 'M-41-8Q-20-14-8-34Q8-12 41-8M-40 8q-22 12-14 40q12-2 18-16M40 8q22 12 14 40q-12-2-18-16' : 'M-41-8q8-12 14-4q6-14 14-3q8-14 15-1q8-12 15 2q8-10 24 6'} />
    <circle cx="-15" cy="4" r="4" fill="currentColor" /><circle cx="15" cy="4" r="4" fill="currentColor" />
    {mouth === 'smile' && <path d="M-14 19q14 14 28 0" />}
    {mouth === 'open' && <ellipse cy="22" rx="8" ry="10" />}
  </g>
}

const tap = <path d="M40 96h92q30 0 30 32v14h-34v-10q0-6-8-6H40zM84 96V78M62 78h44" />
const water = <path d="M136 146v62M145 146v68M154 146v62" />
const heart = (x: number, y: number) => <path d={`M${x} ${y}c-9-15-28-3-18 11l18 17 18-17c10-14-9-26-18-11z`} />

const drawings: Record<LessonIllustration, ReactNode> = {
  call: <>
    <Face x={108} y={160} mouth="open" />
    <path d="M78 206q30-14 60 0l14 78H64zM78 212l-32 36 18 30M138 212l34-8-6-36" />
    <rect x="154" y="126" width="20" height="44" rx="6" />
    <path d="M84 284l-4 50M132 284l4 50M70 336h20M126 336h20" />
    {heart(108, 236)}
    <path d="M188 78h76q12 0 12 12v36q0 12-12 12h-50l-22 18 4-18h-8q-12 0-12-12V90q0-12 12-12z" />
    <text x="226" y="120" textAnchor="middle" fontSize="32" fontWeight="800" fontFamily="Arial, sans-serif" strokeWidth="2">190</text>
    <path d="M184 262h58v52h-58zM242 276h20l14 18v20h-34zM202 262v-10h18v10" />
    {heart(213, 280)}
    <circle cx="204" cy="318" r="10" fill="white" /><circle cx="256" cy="318" r="10" fill="white" />
  </>,
  protect: <>
    <Face x={96} y={150} mouth="open" girl />
    <path d="M66 196q30-14 60 0l14 84H52zM66 202l-30 48M126 204l40-22M74 280l-4 54M118 280l4 54M60 336h20M112 336h20" />
    <path d="M166 186v-28q0-6 6-6t6 6v-8q0-6 6-6t6 6v-2q0-6 6-6t6 6v6q0-5 5-5t5 5v26q0 16-14 18t-26-14z" />
    {heart(96, 226)}
    <path d="M222 214l50 88H172z" /><path d="M222 242v30" strokeWidth="7" /><circle cx="222" cy="286" r="3" fill="currentColor" />
    <path d="M190 336h64M196 302v34M248 302v34" />
  </>,
  wound: <>
    {tap}{water}
    <path d="M280 262h-74q-30-2-44-18-10-10-24-6l-52 14q-12 4-8 14t16 7l30-6-52 20q-12 6-6 15t18 4l46-14-40 22q-10 7-4 14t17 2l44-18-26 18q-6 8 2 12t14 0l30-16q14-8 24-6h89" />
    <g transform="rotate(8 214 288)"><rect x="180" y="276" width="68" height="24" rx="12" fill="white" /><path d="M202 276v24M226 276v24" /><circle cx="210" cy="285" r="1" /><circle cx="218" cy="291" r="1" /></g>
    <path d="M214 212v-62q0-12 12-12h30q12 0 12 12v62zM230 138v-20h22v20M241 118v-14h-20" /><path d="M224 166h34v24h-34z" />
    <circle cx="62" cy="180" r="13" /><circle cx="88" cy="204" r="8" /><circle cx="46" cy="214" r="7" />
  </>,
  nose: <>
    <g transform="translate(118 162) scale(1.35)"><circle r="42" /><path d="M-41-8q8-12 14-4q6-14 14-3q8-14 15-1q8-12 15 2q8-10 24 6" /><circle cx="-15" cy="2" r="3.5" fill="currentColor" /><circle cx="15" cy="2" r="3.5" fill="currentColor" /><path d="M-5 4q-5 10 5 11q10-1 5-11" /><ellipse cy="28" rx="6" ry="4" /></g>
    <path d="M76 226q42-18 84 0l16 76H62z" />
    <path d="M160 232l44 24q12 4 8-10l-22-46-44-20q-12-6-16 2t8 12l18 9M130 182q-6-10 2-14t14 4l10 10" fill="white" />
    <path d="M76 234l-28 42 30 22M62 302h114v34H62zM46 336h146M54 302V210M54 230h16" />
    <circle cx="236" cy="118" r="34" /><path d="M236 118V94M236 118l16 10" /><text x="236" y="176" textAnchor="middle" fontSize="24" fontWeight="800" fontFamily="Arial, sans-serif" strokeWidth="1.5" direction="ltr">10 min</text>
    <path d="M212 300h60v36h-60zM230 300q-6-24 12-30q18 8 14 30" />
  </>,
  burn: <>
    {tap}<path d="M134 146v82M145 146v80M156 146v82" />
    <path d="M284 226H168q-20 0-34 8l-60 6q-14 2-12 12t16 8l28-2-34 10q-12 5-8 14t18 5l34-8-26 12q-9 6-4 13t16 3l32-13q14 6 32 6h118" />
    <path d="M112 226l-14-14M178 218l14-14M128 214l-6-18M164 214l8-18" />
    <path d="M44 336h212M52 336q-6-18 10-18h176q16 0 10 18" />
    <circle cx="236" cy="124" r="32" /><path d="M222 120q4-6 8 0M242 120q4-6 8 0M222 134q14 14 28 0" /><path d="M236 92q-10-14 0-24q10 10 0 24" />
    <path d="M58 176q-12 18 0 24q12-6 0-24zM84 166q-9 14 0 19q9-5 0-19z" />
  </>,
  choking: <>
    <Face x={150} y={136} girl />
    <path d="M118 182q32-14 64 0l12 62h-88zM118 188l-34 44 26 10M182 188l34 44-26 10" />
    {heart(150, 208)}
    <path d="M34 246h232v14H34zM56 260v76M244 260v76" />
    <ellipse cx="150" cy="242" rx="42" ry="9" fill="white" /><circle cx="138" cy="232" r="8" fill="white" /><circle cx="152" cy="228" r="8" fill="white" /><circle cx="165" cy="233" r="8" fill="white" />
    <path d="M226 246v-26h22v26M48 246q-2-22 14-24q16 2 14 24zM62 222v-8" />
    <path d="M104 290h92v46h-92zM98 280h104v10H98z" /><circle cx="122" cy="318" r="9" /><rect x="140" y="306" width="22" height="20" /><path d="M146 306v-5h10v5" /><circle cx="180" cy="316" r="10" /><path d="M175 316h10" />
  </>,
  sting: <>
    <g transform="translate(190 124)"><ellipse rx="46" ry="30" /><path d="M-18-27v54M2-30v60M22-26v52M46 0l16 4-15 5" /><circle cx="-32" cy="-5" r="3.5" fill="currentColor" /><path d="M-38 8q6 6 12 1M-36-20q-10-18-20-14M-28-24q-4-18-16-20M-6-30q-22-34 4-36q20 4 10 36M10-29q10-34 30-22q8 16-18 28" /></g>
    <path d="M132 146q-24 34-54 22t-36 20" strokeDasharray="6 11" />
    <g transform="translate(78 248)"><circle r="16" />{[0, 60, 120, 180, 240, 300].map((angle) => <ellipse key={angle} cy="-31" rx="13" ry="16" transform={`rotate(${angle})`} />)}<path d="M0 48v40M0 74q-26 0-30-20q24-2 30 20M0 80q24 0 28-20q-22-2-28 20" /></g>
    <g transform="translate(212 262) scale(.72)"><circle r="16" />{[0, 60, 120, 180, 240, 300].map((angle) => <ellipse key={angle} cy="-31" rx="13" ry="16" transform={`rotate(${angle})`} />)}<path d="M0 48v56M0 82q-26 0-30-20q24-2 30 20M0 90q24 0 28-20q-22-2-28 20" /></g>
    <path d="M28 338q16-10 32 0t32 0 32 0 32 0 32 0 32 0 32 0M144 336l-6-22M150 336v-30M156 336l8-22" />
  </>,
  fall: <>
    <Face x={150} y={146} />
    <path d="M106 132q0-54 44-56q44 2 44 56q-44-14-88 0zM128 82l-6 40M150 76v46M172 82l6 40" fill="white" />
    <path d="M116 194q34-14 68 0l14 84h-96zM184 200l28 46-14 12" />
    <path d="M118 194l66 56M130 192l64 44" />
    <path d="M112 226l78 6q10 22-8 28l-70 2q-14-20 0-36z" fill="white" /><path d="M190 238q18-4 20 8t-16 10M128 236l10 14M148 238l8 14" />
    <path d="M122 278l-8 54M178 278l8 54M102 336h24M174 336h24" />
    <circle cx="54" cy="304" r="25" /><circle cx="54" cy="304" r="4" /><circle cx="256" cy="304" r="25" /><circle cx="256" cy="304" r="4" />
    <path d="M54 304l18-46h22M72 258l-6-10M256 304l-18-46M230 250l8 8 12-10" />
    {heart(244, 176)}
  </>,
}

export function LessonArt({ illustration }: { illustration: ColoringSheet['illustration'] }) {
  return <>{drawings[illustration as LessonIllustration]}</>
}
