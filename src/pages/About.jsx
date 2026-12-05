import { Link } from 'react-router-dom'
import { school, photos } from '../data/school'
import PageHero from '../components/PageHero'
import { Reveal, Stagger, Item, SplitText, Photo } from '../components/Motion'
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
  { k: 'La création', n: 'Vivaldi', icon: Palette },
  { k: 'La connaissance', n: 'Galilée', icon: Atom },
  { k: 'L’audace', n: 'Jean Mermoz', icon: Spark },
]
export default function About() {
  return (
    <>
      <Seo title="Notre établissement" description="Découvrez le Groupe Scolaire Galilée – Vivaldi – Jean Mermoz : un lieu où se rencontrent art, science et transmission." />
      <PageHero title="Notre établissement" gold={['établissement']} lead={`${school.tagline}. Un lieu où se rencontrent art, science et transmission.`} crumbs={[]} />
      <section className="section ident">
        <span className="ident__ghost" aria-hidden="true">3</span>
        <div className="wrap ident__grid">
          <div>
            <Reveal><div className="eyebrow">Notre identité</div></Reveal>
            <SplitText as="h2" inView className="h-lg" text="Trois noms, une même ambition." gold={['ambition.']} />
            <Reveal delay={0.15} className="ident__lead">
              <p>Le Groupe Scolaire Galilée – Vivaldi – Jean Mermoz réunit trois références qui disent l’esprit de l’établissement : la création, la connaissance et l’audace.</p>
            </Reveal>
          </div>
          <div>
            <Stagger as="ul" className="ident__list" gap={0.14}>
              {values.map((v, i) => (
                <Item as="li" key={v.k} className="ident__row">
                  <span className="ident__n" aria-hidden="true">0{i + 1}</span>
                  <div><small>{v.k}</small><b>{v.n}</b></div>
                  <span className="ident__ic" aria-hidden="true"><v.icon /></span>
                </Item>
              ))}
            </Stagger>
            <Reveal delay={0.2} className="ident__txt"><p>Notre projet est de faire se rencontrer art, science et transmission, pour offrir aux élèves un environnement où l’on apprend avec exigence, où l’on ose créer et où chacun peut révéler ses talents.</p></Reveal>
          </div>
        </div>
      </section>
      <section className="section section--cream">
        <div className="wrap">
          <Stagger className="tiles">
            {names.map((c, i) => <TileCard key={c.t} {...c} n={`0${i + 1}`} />)}
          </Stagger>
        </div>
      </section>
      <section className="section">
        <div className="wrap cols" style={{ alignItems: 'center' }}>
          <Photo photo={photos.classroom} sizes="(max-width: 900px) 100vw, 600px" style={{ aspectRatio: '4/3' }} />
          <div>
            <Reveal><div className="eyebrow">Notre approche</div></Reveal>
            <SplitText as="h2" inView className="h-lg" text="Apprendre avec méthode, grandir avec confiance." gold={['confiance.']} />
            <Reveal delay={0.1} className="prose" style={{ marginTop: 24 }}>
              <p>Chaque élève est accompagné pour progresser à son rythme, dans un climat bienveillant. La collaboration, l’entraide et l’usage d’outils numériques adaptés enrichissent le quotidien de la classe.</p>
            </Reveal>
            <Reveal delay={0.2} style={{ marginTop: 28 }}><Link to="/cycles" className="btn">Découvrir nos cycles <Arrow /></Link></Reveal>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
