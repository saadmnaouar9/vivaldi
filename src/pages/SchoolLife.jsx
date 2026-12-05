import { Link } from 'react-router-dom'
import { school, photos } from '../data/school'
import PageHero from '../components/PageHero'
import { Reveal, SplitText, Stagger, Item } from '../components/Motion'
import { Arrow, Users, Palette, Laptop, Heart } from '../components/Icons'
import TileCard from '../components/TileCard'
import Gallery from '../components/Gallery'
import CtaBand from '../components/CtaBand'
import Seo from '../components/Seo'

const pts = [
  { icon: Users, photo: photos.collab, t: 'Apprendre ensemble', d: 'Travaux de groupe, entraide et projets collectifs rythment la vie de la classe.' },
  { icon: Palette, photo: photos.arts, t: 'Créer et s’exprimer', d: 'L’art et la musique ouvrent des espaces d’expression pour chaque élève.' },
  { icon: Laptop, photo: photos.digital, t: 'Apprendre avec le numérique', d: 'Des outils adaptés et accessibles au service des apprentissages.' },
  { icon: Heart, photo: photos.teacher, pos: '50% 28%', t: 'Être accompagné', d: 'Une équipe attentive au bien-être et à la progression de chacun.' },
]
export default function SchoolLife() {
  return (
    <>
      <Seo title="Vie scolaire" description="La vie quotidienne au Groupe Scolaire Galilée – Vivaldi – Jean Mermoz : apprendre ensemble, créer, s’exprimer et grandir." />
      <PageHero title="Vie scolaire" gold={['scolaire']} lead="Au-delà des cours, une communauté où l’on apprend ensemble, où l’on s’exprime et où l’on se sent accompagné." />
      <section className="section">
        <div className="wrap">
          <Stagger className="tiles tiles--4" gap={0.08}>
            {pts.map((c, i) => <TileCard key={c.t} {...c} n={`0${i + 1}`} />)}
          </Stagger>
        </div>
      </section>
      <section className="section section--cream">
        <div className="wrap">
          <div className="section-head"><Reveal><div className="eyebrow">En images</div></Reveal><SplitText as="h2" inView className="h-lg" text="Le quotidien de l’école." gold={['quotidien']} /></div>
          <Gallery />
          <Reveal style={{ marginTop: 40 }}><p className="lead">Retrouvez les photos de nos événements et projets sur <a className="link-arrow" href={school.instagram.url} target="_blank" rel="noopener noreferrer">Instagram {school.instagram.handle} <Arrow /></a></p></Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
