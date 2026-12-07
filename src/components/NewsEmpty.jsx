import { school } from '../data/school'
import { Stagger, Item, Reveal } from './Motion'
import { Instagram, Arrow } from './Icons'

const topics = [
  { t: 'Annonces', d: 'Rentrée, informations pratiques et nouveautés de l’école.' },
  { t: 'Projets de classe', d: 'Ce que les élèves créent, expérimentent et apprennent.' },
  { t: 'Événements', d: 'Sorties, fêtes et temps forts de l’année.' },
  { t: 'Moments de vie', d: 'Le quotidien de l’école en images.' },
]
export default function NewsEmpty() {
  const { instagram } = school
  const nf = (n) => n.toLocaleString('fr-FR')
  return (
    <div className="nfeed">
      <Stagger className="nfeed__grid" as="ul">
        {topics.map(({ t, d }, i) => (
          <Item key={t} as="li">
            <a className="nfeed__item" href={instagram.url} target="_blank" rel="noopener noreferrer">
              <span className="nfeed__n">0{i + 1}</span>
              <b>{t}</b>
              <em>{d}</em>
              <Arrow />
            </a>
          </Item>
        ))}
      </Stagger>
      <Reveal className="nfeed__bar">
        <span className="nfeed__who"><Instagram />{instagram.handle}</span>
        <span className="nfeed__stats"><b>{nf(instagram.posts)}</b> publications <i /> <b>{nf(instagram.followers)}</b> abonnés</span>
        <a className="btn btn--gold" href={instagram.url} target="_blank" rel="noopener noreferrer" aria-label={`Ouvrir Instagram ${instagram.handle}`}>Voir nos publications <Arrow /></a>
      </Reveal>
    </div>
  )
}
