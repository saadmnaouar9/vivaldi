import { Link } from 'react-router-dom'
import { school, photos } from '../data/school'
import TileCard from '../components/TileCard'
import PageHero from '../components/PageHero'
import { Reveal, SplitText, Stagger, Item } from '../components/Motion'
import { Arrow, Palette, Atom, Ball, Spark } from '../components/Icons'
import CtaBand from '../components/CtaBand'
import Seo from '../components/Seo'

const acts = [
  { icon: Palette, photo: photos.arts, t: 'Arts & musique', d: 'Éveil artistique, découverte musicale et expression créative.' },
  { icon: Atom, photo: photos.students, t: 'Sciences & projets', d: 'Observer, expérimenter, comprendre : la démarche scientifique en action.' },
  { icon: Ball, t: 'Sport & bien-être', d: 'Bouger, coopérer et se dépasser dans un esprit d’équipe.' },
  { icon: Spark, t: 'Événements', d: 'Fêtes, sorties et temps forts qui rythment l’année scolaire.' },
]
export default function Activities() {
  return (
    <>
      <Seo title="Activités" description="Arts, sciences, sport et événements : les activités du Groupe Scolaire Galilée – Vivaldi – Jean Mermoz." />
      <PageHero title="Activités" gold={['Activités']} lead="Des temps pour créer, expérimenter, bouger et célébrer, en prolongement de la classe." />
      <section className="section">
        <div className="wrap">
          <Stagger className="tiles tiles--4">
            {acts.map((c, i) => <TileCard key={c.t} {...c} n={`0${i + 1}`} />)}
          </Stagger>
          <Reveal style={{ marginTop: 40 }}>
            <div className="anote">
              <div className="anote__tx">
                <strong>Calendrier et modalités</strong>
                <p>Le calendrier détaillé et les modalités de chaque activité sont communiqués par l’école.</p>
              </div>
              <div className="anote__links">
                <Link to="/contact" className="link-arrow">Contacter l’administration <Arrow /></Link>
                <a href={school.instagram.url} target="_blank" rel="noopener noreferrer" className="link-arrow">Suivre sur Instagram <Arrow /></a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
