import { school } from '../data/school'
import { Reveal } from './Motion'
import { Instagram, Arrow, Spark, Book, Users, Heart } from './Icons'

const topics = [
  { icon: Spark, t: 'Annonces', d: 'Rentrée, informations pratiques et nouveautés de l’école.' },
  { icon: Book, t: 'Projets de classe', d: 'Ce que les élèves créent, expérimentent et apprennent.' },
  { icon: Users, t: 'Événements', d: 'Sorties, fêtes et temps forts de l’année.' },
  { icon: Heart, t: 'Moments de vie', d: 'Le quotidien de l’école en images.' },
]
export default function NewsEmpty() {
  const { instagram } = school
  const nf = (n) => n.toLocaleString('fr-FR')
  return (
    <Reveal className="nfeed">
      <a className="nfeed__card" href={instagram.url} target="_blank" rel="noopener noreferrer" aria-label={`Ouvrir Instagram ${instagram.handle}`}>
        <span className="nfeed__badge"><Instagram /></span>
        <span className="nfeed__handle">{instagram.handle}</span>
        <h3>Nos actualités vivent sur Instagram.</h3>
        <span className="nfeed__stats"><b>{nf(instagram.posts)}</b> publications <i /> <b>{nf(instagram.followers)}</b> abonnés</span>
        <span className="btn btn--gold">Voir nos publications <Arrow /></span>
      </a>
      <ul className="nfeed__list" aria-label="Ce que vous y trouverez">
        {topics.map(({ icon: Ic, t, d }) => (
          <li key={t}>
            <a href={instagram.url} target="_blank" rel="noopener noreferrer">
              <span className="nfeed__ic"><Ic /></span>
              <span className="nfeed__tx"><b>{t}</b><em>{d}</em></span>
              <Arrow />
            </a>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}
