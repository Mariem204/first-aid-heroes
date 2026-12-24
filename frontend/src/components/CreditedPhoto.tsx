import { useLanguage } from '../contexts/LanguageContext'
import { lessonPhotos } from '../data/photos'
import type { TopicId } from '../data/topics'

/** Vraie photo, avec son auteur et sa licence : c'est obligatoire. */
export function CreditedPhoto({ id, isDark = false, className = '' }: { id: TopicId; isDark?: boolean; className?: string }) {
  const { language } = useLanguage()
  const photo = lessonPhotos[id]
  return <figure className={className}>
    <img src={photo.image} alt={photo.caption[language]} className="aspect-[4/3] w-full rounded-3xl object-cover shadow-[0_14px_30px_rgba(6,29,66,.25)]" />
    <figcaption dir="ltr" className={`mt-2 text-xs font-bold rtl:text-right ${isDark ? 'text-sky-100' : 'text-slate-600'}`}>Photo : <a href={photo.source} target="_blank" rel="noreferrer" className="underline">{photo.author}</a>, <a href={photo.licenseUrl} target="_blank" rel="noreferrer" className="underline">{photo.license}</a>, Wikimedia Commons</figcaption>
  </figure>
}
