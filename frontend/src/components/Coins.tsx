import { Icon3D } from './Icon3D'

export function Coins({ amount, className = '' }: { amount: number; className?: string }) {
  return <span className={`inline-flex items-center gap-1.5 font-black text-navy-950 ${className}`}><Icon3D name="coin" className="text-[1.5em]" /><span dir="ltr">{amount}</span></span>
}
