import { Link, useParams, Navigate } from 'react-router-dom'
import { cycles, photos } from '../data/school'
import PageHero from '../components/PageHero'
import { motion } from 'framer-motion'
import { Reveal, Stagger, Item, SplitText, ease } from '../components/Motion'
import { Arrow, Check, Chevron, Info, Heart, Book, Users, Atom } from '../components/Icons'
import TileCard from '../components/TileCard'
import CtaBand from '../components/CtaBand'
import Seo from '../components/Seo'

const imageFor = { maternelle: photos.arts, primaire: photos.lesson, college: photos.collab, lycee: photos.digital }
const cycleIcon = { maternelle: Heart, primaire: Book, college: Users, lycee: Atom }

export default function Cycles() {
  return (
    <>
      <Seo title="Nos cycles" description="Maternelle, Primaire, Collège, Lycée : découvrez les cycles du Groupe Scolaire Galilée – Vivaldi – Jean Mermoz." />
      <PageHero title="Nos cycles" gold={['cycles']} lead="Un accompagnement pensé pour chaque étape de la scolarité, de l’éveil aux études supérieures." />
      <section className="section">
        <div className="wrap">
          <Stagger className="tiles tiles--4">
            {cycles.map((c, i) => <TileCard key={c.slug} to={`/cycles/${c.slug}`} n={`0${i + 1}`} t={c.name} tag={c.ages} d={c.short} icon={cycleIcon[c.slug]} photo={imageFor[c.slug]} pos='50% 45%' />)}
          </Stagger>
        </div>
      </section>
      <CtaBand />
    </>
  )
}



function CycleBackdrop({ photo, pos, num, total }) {
  return (
    <motion.div className="chero__img" initial={{ clipPath: 'inset(0 0 0 100%)' }} animate={{ clipPath: 'inset(0 0 0 0%)' }} transition={{ duration: 1.3, ease }}>
      <img src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} fetchpriority="high" style={{ objectPosition: pos }} />
      <div className="chero__badge"><b>{num}</b><span>/ 0{total}<i>Cycle</i></span></div>
    </motion.div>
  )
}

export function CyclePage() {
  const { slug } = useParams()
  const idx = cycles.findIndex((x) => x.slug === slug)
  const c = cycles[idx]
  if (!c) return <Navigate to="/cycles" replace />
  const photo = imageFor[c.slug]
  const others = cycles.filter((x) => x.slug !== c.slug)
  const num = `0${idx + 1}`
  return (
    <>
      <Seo title={c.name} description={`${c.name} au Groupe Scolaire Galilée – Vivaldi – Jean Mermoz : ${c.short}`} />
      <section className="chero">
        <div className="chero__txt">
          <nav className="crumbs" aria-label="Fil d’Ariane">
            <Link to="/">Accueil</Link><span>/ <Link to="/cycles">Nos cycles</Link></span><span>/ <span aria-current="page">{c.name}</span></span>
          </nav>
          <motion.div className="eyebrow" initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.8, ease }}>{c.ages}</motion.div>
          <SplitText text={c.name} className="chero__t" delay={0.25} />
          <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.9, ease }}>{c.short}</motion.p>
          <motion.div className="hero__ctas" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 0.9, ease }}>
            <Link to="/pre-inscription" className="btn btn--gold">Pré-inscription <Arrow /></Link>
            <Link to="/contact" className="btn btn--ghost-light">Poser une question</Link>
          </motion.div>
        </div>
        <CycleBackdrop photo={photo} pos='50% 45%' num={num} total={cycles.length} />
      </section>

      <section className="section">
        <div className="wrap cstate">
          <Reveal><div className="eyebrow" style={{ justifyContent: 'center' }}>Le cycle {c.name}</div></Reveal>
          <SplitText as="h2" inView className="cstate__t" text={c.intro} />
        </div>
      </section>

      <section className="section section--cream" style={{ paddingTop: 'clamp(64px, 8vw, 110px)' }}>
        <div className="wrap">
          <div className="section-head section-head--row">
            <div>
              <Reveal><div className="eyebrow">En bref</div></Reveal>
              <SplitText as="h2" inView className="h-lg" text="Ce que nous construisons ensemble." gold={['ensemble.']} />
            </div>
          </div>
          <Stagger className="kgrid" gap={0.1}>
            {c.points.map((p, i) => (
              <Item className="kcard" key={p}>
                <span className="kcard__n">0{i + 1}</span>
                <p>{p}</p>
                <span className="kcard__ck"><Check /></span>
              </Item>
            ))}
          </Stagger>
          <Reveal style={{ marginTop: 28 }}>
            <div className="notice"><Info /><span>Pour connaître les modalités d’accueil, les horaires et les programmes de ce cycle, <Link to="/contact">contactez l’administration</Link>.</span></div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head section-head--row">
            <div>
              <Reveal><div className="eyebrow">Poursuivre</div></Reveal>
              <SplitText as="h2" inView className="h-lg" text="Découvrir les autres cycles." gold={['autres']} />
            </div>
            <Reveal><Link to="/cycles" className="link-arrow">Tous les cycles <Arrow /></Link></Reveal>
          </div>
          <Stagger className="tiles">
            {others.map((o) => <TileCard key={o.slug} to={`/cycles/${o.slug}`} n={`0${cycles.indexOf(o) + 1}`} t={o.name} tag={o.ages} d={o.short} icon={cycleIcon[o.slug]} photo={imageFor[o.slug]} pos='50% 45%' />)}
          </Stagger>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
