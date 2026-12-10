import { Link, useParams, Navigate } from 'react-router-dom'
import { cycles, photos } from '../data/school'
import PageHero from '../components/PageHero'
import { motion } from 'framer-motion'
import { Reveal, Stagger, SplitText, Photo, ease } from '../components/Motion'
import { Arrow, Arc, Heart, Book, Users, Atom } from '../components/Icons'
import TileCard from '../components/TileCard'
import CtaBand from '../components/CtaBand'
import Seo from '../components/Seo'

const imageFor = { maternelle: photos.maternelle, primaire: photos.primaire, college: photos.college, lycee: photos.lycee }
const secondFor = { maternelle: photos.artsLife, primaire: photos.formSide, college: photos.collabLife, lycee: photos.digitalLife }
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



export function CyclePage() {
  const { slug } = useParams()
  const idx = cycles.findIndex((x) => x.slug === slug)
  const c = cycles[idx]
  if (!c) return <Navigate to="/cycles" replace />
  const photo = imageFor[c.slug]
  const num = `0${idx + 1}`
  return (
    <>
      <Seo title={c.name} description={`${c.name} au Groupe Scolaire Galilée – Vivaldi – Jean Mermoz : ${c.short}`} />

      <section className="prh prh--cy">
        <motion.img className="prh__ph" src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} fetchPriority="high" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.6, ease }} />
        <Arc className="prh__arc prh__arc--a" />
        <Arc className="prh__arc prh__arc--b" />
        <div className="wrap prh__in">
          <nav className="crumbs" aria-label="Fil d’Ariane">
            <Link to="/">Accueil</Link><span>/ <Link to="/cycles">Nos cycles</Link></span><span>/ <span aria-current="page">{c.name}</span></span>
          </nav>
          <motion.div className="eyebrow cyh__eb" initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.8, ease }}>{num} / 0{cycles.length} · {c.ages}</motion.div>
          <SplitText text={c.name} className="h-xl prh__h" delay={0.25} />
          <motion.p className="prh__lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.9, ease }}>{c.short}</motion.p>
          <motion.div className="cyh__ctas" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 0.9, ease }}>
            <Link to="/pre-inscription" className="btn btn--gold">Pré-inscription <Arrow /></Link>
            <Link to="/contact" className="btn btn--ghost-light">Poser une question</Link>
          </motion.div>
        </div>
        <span className="prh__wave" aria-hidden="true" />
      </section>

      <section className="section cyi">
        <div className="wrap cyi__grid">
          <div className="cyi__l">
            <Reveal><div className="eyebrow">Le cycle {c.name}</div></Reveal>
            <SplitText as="h2" inView className="cyi__t" text={c.intro} />
            <Photo className="cyi__ph" photo={secondFor[c.slug]} sizes="(max-width: 1000px) 100vw, 640px" />
          </div>
          <div className="cyi__r">
            <Reveal><div className="cyi__lab">Ce que nous construisons ensemble</div></Reveal>
            <ol className="cyi__list">
              {c.points.map((p, i) => (
                <motion.li key={p} className="cyi__it" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8, delay: i * 0.08, ease }}>
                  <span className="cyi__n">0{i + 1}</span>
                  <p>{p}</p>
                </motion.li>
              ))}
            </ol>
            <Reveal delay={0.1}>
              <div className="cyi__note">
                <div>
                  <strong>Modalités d’accueil, horaires et programmes</strong>
                  <p>Les informations pratiques de ce cycle vous sont communiquées par l’administration.</p>
                </div>
                <Link to="/contact" className="link-arrow">Contacter l’administration <Arrow /></Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--cream cyp">
        <div className="wrap">
          <div className="cyp__head">
            <div>
              <Reveal><div className="eyebrow">Le parcours</div></Reveal>
              <SplitText as="h2" inView className="h-lg" text="De l’éveil à l’avenir, une seule continuité." gold={['continuité.']} />
            </div>
            <Reveal><Link to="/cycles" className="link-arrow">Tous les cycles <Arrow /></Link></Reveal>
          </div>
          <motion.ol className="cyp__list" initial="hidden" whileInView="show" viewport={{ once: true, margin: '0px 0px -12% 0px' }} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.18, delayChildren: 0.1 } } }}>
            <motion.span className="cyp__line" aria-hidden="true" variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.6, ease } } }} />
            {cycles.map((o, i) => {
              const Ic = cycleIcon[o.slug]
              const cur = o.slug === c.slug
              return (
                <motion.li key={o.slug} className={`cyp__it ${cur ? 'is-cur' : ''}`} variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } } }}>
                  <Link to={`/cycles/${o.slug}`} aria-current={cur ? 'page' : undefined}>
                    <span className="cyp__ic"><Ic /></span>
                    <small>0{i + 1}{cur ? ' · Vous êtes ici' : ''}</small>
                    <strong>{o.name}</strong>
                    <span className="cyp__d">{o.ages}</span>
                  </Link>
                </motion.li>
              )
            })}
          </motion.ol>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
