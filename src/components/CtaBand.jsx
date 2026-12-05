import { Link } from 'react-router-dom'
import { photos, school } from '../data/school'
import { Reveal, SplitText } from './Motion'
import { Rings, Arrow, Instagram } from './Icons'

export default function CtaBand() {
  return (
    <section className="cta2" aria-labelledby="cta-t">
      <img className="cta2__bg" src={photos.tablet.src} alt="" loading="lazy" decoding="async" />
      <div className="cta2__shade" />
      <Rings className="cta2__ring" />
      <div className="wrap cta2__in">
        <Reveal><div className="eyebrow">Rejoignez-nous</div></Reveal>
        <SplitText as="h2" inView className="h-xl" text="Offrez à votre enfant un avenir plein de possibilités." gold={['possibilités.']} />
        <Reveal delay={0.2}><p className="lead">Venez rencontrer l’équipe, découvrir l’établissement et poser toutes vos questions.</p></Reveal>
        <Reveal delay={0.3} className="cta2__btns">
          <Link to="/pre-inscription" className="btn btn--gold">Demander une visite <Arrow /></Link>
          <Link to="/contact" className="btn btn--ghost-light">Nous contacter <Arrow /></Link>
        </Reveal>
        <Reveal delay={0.4}>
          <a className="cta2__ig" href={school.instagram.url} target="_blank" rel="noopener noreferrer"><Instagram /> Suivez-nous sur {school.instagram.handle}</a>
        </Reveal>
      </div>
    </section>
  )
}
