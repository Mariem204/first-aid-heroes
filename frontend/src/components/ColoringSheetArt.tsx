import { useLanguage } from '../contexts/LanguageContext'
import type { ColoringSheet } from '../data/coloring'

const corners = [[21, 21], [279, 21], [21, 403], [279, 403]]

/** Feuille A4 complète : cadre à colorier, titre en lettres creuses, dessin et ligne pour le prénom. */
export function ColoringSheetArt({ sheet }: { sheet: ColoringSheet }) {
  const { language, page } = useLanguage()
  const title = page.coloring.titles[sheet.id]
  const isRtl = language === 'ar'
  const titleSize = Math.min(26, 430 / title.length)

  return <svg viewBox="0 0 300 424" className="h-full w-full bg-white text-black" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label={title} fontFamily="Nunito, 'Arial Rounded MT Bold', Arial, sans-serif">
    <rect x="8" y="8" width="284" height="408" rx="18" strokeWidth="1.8" />
    <rect x="15" y="15" width="270" height="394" rx="13" strokeWidth="1" strokeDasharray="1 6" />
    {corners.map(([x, y]) => <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}><circle r="13" fill="white" stroke="none" /><path d="M0 9C-13 0-9-9-4-9-1-9 0-6 0-5 0-6 1-9 4-9 9-9 13 0 0 9Z" fill="white" strokeWidth="1.5" /></g>)}
    <text x="150" y="47" textAnchor="middle" direction={isRtl ? 'rtl' : 'ltr'} fill="white" strokeWidth={titleSize * .09} paintOrder="stroke" fontSize={titleSize} fontWeight="900">{title}</text>
    <image href={sheet.image} x="22" y="60" width="256" height="289" />
    <rect x="22" y="60" width="256" height="289" rx="10" strokeWidth="1.4" />
    <g fill="currentColor" stroke="none" fontWeight="800" direction={isRtl ? 'rtl' : 'ltr'}>
      <text x={isRtl ? 262 : 38} y="376" fontSize="11">{page.coloring.name}</text>
      <text x="150" y="398" textAnchor="middle" fontSize="8.5">{page.coloring.slogan}</text>
    </g>
    <path d={isRtl ? 'M215 378H60' : 'M115 378H262'} strokeWidth="1" strokeDasharray="1 4" />
  </svg>
}
