import { Link } from 'react-router-dom'
import { school, photos } from '../data/school'
import PageHero from '../components/PageHero'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Reveal, Stagger, Item, SplitText, Photo, ease } from '../components/Motion'
import { Palette, Atom, Spark, Arrow } from '../components/Icons'
import TileCard from '../components/TileCard'
import CtaBand from '../components/CtaBand'
import Seo from '../components/Seo'

const logoG = { src: '/images/logo-galilee.png', alt: 'Logo Galilée, Collège – Lycée', w: 700, h: 574 }
const logoV = { src: '/images/logo-vivaldi.png', alt: 'Logo Vivaldi, Groupe Scolaire', w: 700, h: 649 }
const logoJ = { src: '/images/logo-jean-mermoz.png', alt: 'Logo Jean Mermoz, Groupe Scolaire', w: 700, h: 698 }
const names = [
  { icon: Palette, logo: logoV, t: 'Vivaldi', d: 'Le compositeur vénitien : la musique, l’harmonie, la créativité.' },
  { icon: Atom, logo: logoG, t: 'Galilée', d: 'Le savant qui a changé notre regard sur le monde : l’observation, la rigueur, la curiosité.' },
  { icon: Spark, logo: logoJ, t: 'Jean Mermoz', d: 'L’aviateur pionnier : l’audace, la persévérance, le goût du dépassement.' },
]
const values = [
  { k: 'La création', n: 'Vivaldi' },
  { k: 'La connaissance', n: 'Galilée' },
  { k: 'L’audace', n: 'Jean Mermoz' },
]
const approach = [
  { t: 'Son rythme', d: 'Chaque élève progresse à sa mesure.' },
  { t: 'Bienveillance', d: 'Un climat serein pour apprendre.' },
  { t: 'Entraide', d: 'La collaboration au quotidien.' },
  { t: 'Numérique', d: 'Des outils adaptés à la classe.' },
]

export default function About() {
  const [act, setAct] = useState(0)
  return (
    <>
      <Seo title="Notre établissement" description="Découvrez le Groupe Scolaire Galilée – Vivaldi – Jean Mermoz : un lieu où se rencontrent art, science et transmission." />
      <PageHero title="Notre établissement" gold={['établissement']} lead={`${school.tagline}. Un lieu où se rencontrent art, science et transmission.`} crumbs={[]} />
      <section className="section ident">
        <div className="wrap">
          <div className="ident__head">
            <div>
              <Reveal><div className="eyebrow">Notre identité</div></Reveal>
              <SplitText as="h2" inView className="h-lg" text="Trois noms, une même ambition." gold={['ambition.']} />
            </div>
            <Reveal delay={0.15} className="ident__lead">
              <p>Le Groupe Scolaire Galilée – Vivaldi – Jean Mermoz réunit trois références qui disent l’esprit de l’établissement : la création, la connaissance et l’audace.</p>
            </Reveal>
          </div>
          <motion.ul className="ident__list" initial="hidden" whileInView="show" viewport={{ once: true, margin: '0px 0px -15% 0px' }}>
            {values.map((v, i) => (
              <li key={v.k} className={`ident__row ${act === i ? 'is-on' : ''}`} tabIndex={0} onMouseEnter={() => setAct(i)} onFocus={() => setAct(i)} onClick={() => setAct(i)}>
                <motion.span className="ident__rule" aria-hidden="true" variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.2, delay: i * 0.18, ease } } }} />
                <span className="ident__bar" aria-hidden="true" />
                <div className="ident__line">
                  <span className="ident__n" aria-hidden="true">0{i + 1}</span>
                  <span className="ident__nm"><motion.b variants={{ hidden: { y: '112%' }, show: { y: 0, transition: { duration: 1.1, delay: 0.25 + i * 0.18, ease } } }}>{v.n}</motion.b></span>
                  <motion.small variants={{ hidden: { opacity: 0, x: 24 }, show: { opacity: 1, x: 0, transition: { duration: 1, delay: 0.7 + i * 0.18, ease } } }}>{v.k}</motion.small>
                </div>
                <div className="ident__more"><p>{names[i].d}</p></div>
              </li>
            ))}
            <motion.span className="ident__rule ident__rule--end" aria-hidden="true" variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.2, delay: 0.6, ease } } }} />
          </motion.ul>
          <Reveal delay={0.2} className="ident__txt"><p>Notre projet est de faire se rencontrer art, science et transmission, pour offrir aux élèves un environnement où l’on apprend avec exigence, où l’on ose créer et où chacun peut révéler ses talents.</p></Reveal>
        </div>
      </section>
      <section className="section section--cream">
        <div className="wrap">
          <Stagger className="tiles">
            {names.map((c, i) => <TileCard key={c.t} {...c} n={`0${i + 1}`} />)}
          </Stagger>
        </div>
      </section>
      <section className="section appr">
        <div className="wrap">
          <div className="appr__head">
            <div>
              <Reveal><div className="eyebrow">Notre approche</div></Reveal>
              <SplitText as="h2" inView className="h-lg" text="Apprendre avec méthode, grandir avec confiance." gold={['confiance.']} />
            </div>
            <div className="appr__side">
              <Reveal delay={0.1}><p>Chaque élève est accompagné pour progresser à son rythme, dans un climat bienveillant. La collaboration, l’entraide et l’usage d’outils numériques adaptés enrichissent le quotidien de la classe.</p></Reveal>
              <Reveal delay={0.2}><Link to="/cycles" className="btn">Découvrir nos cycles <Arrow /></Link></Reveal>
            </div>
          </div>
          <Photo className="appr__ph" photo={photos.classroom} sizes="(max-width: 1240px) 100vw, 1240px" imgStyle={{ objectPosition: '50% 40%' }} />
          <Stagger as="ul" className="appr__list">
            {approach.map((x, i) => (
              <Item as="li" key={x.t} className="appr__it">
                <span className="appr__n">0{i + 1}</span>
                <strong>{x.t}</strong>
                <span>{x.d}</span>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
