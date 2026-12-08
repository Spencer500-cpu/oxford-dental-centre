import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
export default function ServiceCard({ service }) {
  return <article data-scroll-reveal className="photo-card group overflow-hidden rounded-2xl bg-white shadow-soft">
    <div className="photo-frame aspect-[16/10] overflow-hidden bg-mint"><img src={service.image} alt={`${service.title} at Oxford Dental Centre`} loading="lazy" decoding="async" className="photo-interactive h-full w-full object-cover"/></div>
    <div className="p-6"><h3 className="font-display text-xl text-forest">{service.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{service.desc}</p><Link to={service.path} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal">Learn more <ArrowUpRight size={16}/></Link></div>
  </article>
}