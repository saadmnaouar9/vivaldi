import { useState } from 'react'
import { photos, school } from '../data/school'
import { Stagger, Item } from './Motion'
import { Expand, Instagram, Arrow } from './Icons'
import Lightbox from './Lightbox'

const items = [
  { ...photos.lesson, caption: 'En classe', cls: 'g-a', pos: '50% 50%' },
  { ...photos.artsGallery, caption: 'Univers artistique et musical', cls: 'g-b', pos: '50% 50%' },
  { ...photos.collabGallery, caption: 'Travail en groupe', cls: 'g-c', pos: '50% 50%' },
  { ...photos.teacherGallery, caption: 'Accompagnement des élèves', cls: 'g-d', pos: '50% 30%' },
  { ...photos.digitalGallery, caption: 'Outils numériques', cls: 'g-e', pos: '50% 50%' },
]
export default function Gallery() {
  const [i, setI] = useState(null)
  return (
    <>
      <Stagger className="mosaic" gap={0.08}>
        {items.map((p, n) => (
          <Item key={p.src} className={`mosaic__i ${p.cls}`}>
            <button className="gal" onClick={() => setI(n)} aria-label={`Agrandir : ${p.caption}`}>
              <img src={n === 0 ? p.src : p.sm} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" style={{ objectPosition: p.pos }} />
              <span className="gal__o"><span>{p.caption}</span><Expand /></span>
            </button>
          </Item>
        ))}
        <Item className="mosaic__i g-f">
          <a className="mosaic__ig" href={school.instagram.url} target="_blank" rel="noopener noreferrer">
            <Instagram className="mosaic__igi" />
            <b>Plus de photos sur Instagram</b>
            <span>{school.instagram.handle} <Arrow /></span>
          </a>
        </Item>
      </Stagger>
      <Lightbox items={items} index={i} onClose={() => setI(null)} onChange={setI} />
    </>
  )
}
