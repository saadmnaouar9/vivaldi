import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { school, photos } from '../data/school'
import ContactForm from '../components/ContactForm'
import { Reveal, SplitText, Stagger, Item, Photo, ease } from '../components/Motion'
import { Pin, Phone, Mail, Instagram, Clock, Calendar, Arrow, Rings, Book } from '../components/Icons'
import Seo from '../components/Seo'

export default function Contact() {
  const { contact, instagram } = school
  const q = contact.address ? encodeURIComponent(contact.address) : null
  const mapLink = q && `https://www.google.com/maps/search/?api=1&query=${q}`
  const cards = [
    contact.address && { icon: Pin, t: 'Adresse', v: contact.address, href: mapLink, ext: true },
    contact.phone && { icon: Phone, t: 'Téléphone', v: contact.phone, href: `tel:${contact.phone.replace(/\s/g, '')}` },
    contact.email && { icon: Mail, t: 'E-mail', v: contact.email, href: `mailto:${contact.email}` },
    { icon: Instagram, t: 'Instagram', v: instagram.handle, href: instagram.url, ext: true },
    contact.hours && { icon: Clock, t: 'Horaires', v: contact.hours },
    { icon: Calendar, t: 'Prendre rendez-vous', v: 'Planifiez une visite', href: '#formulaire' },
  ].filter(Boolean)
  return (
    <>
      <Seo title="Contact" description="Contactez l’administration du Groupe Scolaire Galilée – Vivaldi – Jean Mermoz." />

      <section className="cth">
        <img className="cth__img" src={photos.campusNew.src} alt="" width={photos.campusNew.w} height={photos.campusNew.h} decoding="async" />
        <motion.div className="cth__art" initial={{ opacity: 0, rotate: -20 }} animate={{ opacity: 1, rotate: 0 }} transition={{ duration: 2, ease }}><Rings /></motion.div>
        <div className="wrap cth__in">
          <nav className="crumbs" aria-label="Fil d’Ariane">
            <Link to="/">Accueil</Link>
            <span>/ <span aria-current="page">Contact</span></span>
          </nav>
          <SplitText text="Parlons ensemble." className="h-xl" gold={['ensemble.']} />
          <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.9, ease }}>
            Une question, une visite à organiser ?<br />Notre équipe est à votre écoute.
          </motion.p>
          <motion.span className="cth__rule" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.8, duration: 1, ease }} />
        </div>
      </section>

      <div className="wrap">
        <Stagger className="ctc" gap={0.08}>
          {cards.map((c) => {
            const El = c.href ? 'a' : 'div'
            const props = c.href ? { href: c.href, ...(c.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {}) } : {}
            return (
              <Item key={c.t} className="ctc__cell">
                <El className="ctc__card" {...props}>
                  <c.icon className="ctc__ic" />
                  <span className="ctc__tx"><small>{c.t}</small><b>{c.v}</b></span>
                  {c.href && <Arrow className="ctc__go" />}
                </El>
              </Item>
            )
          })}
        </Stagger>
      </div>

      <section className="section" id="formulaire">
        <div className="wrap cform__grid">
          <Reveal className="cform__photo">
            <Photo photo={photos.campus} sizes="(max-width: 900px) 90vw, 520px" style={{ aspectRatio: '4/3.3' }} imgStyle={{ objectPosition: '50% 40%' }} />
          </Reveal>
          <div>
            <Reveal><div className="eyebrow">Écrivez-nous</div></Reveal>
            <SplitText as="h2" inView className="h-md" text="Envoyez-nous un message" />
            <Reveal delay={0.1}><p className="cform__sub">Une question ? Écrivez-nous, nous vous répondrons avec plaisir.</p></Reveal>
            <Reveal delay={0.15}><ContactForm kind="contact" boxed /></Reveal>
          </div>
        </div>
      </section>

      {contact.address && (
        <section className="section section--cream cloc">
          <div className="wrap cloc__grid">
            <div className="cloc__txt">
              <Reveal><div className="eyebrow">Nous trouver</div></Reveal>
              <SplitText as="h2" inView className="h-md" text="Venez découvrir notre établissement" />
              <Reveal delay={0.15}>
                <p className="cform__sub">Notre école vous accueille pour une visite et une rencontre avec notre équipe.</p>
                <address className="cloc__addr"><Pin /><span>{contact.address}</span></address>
                <a className="btn btn--gold" href={mapLink} target="_blank" rel="noopener noreferrer">Obtenir l’itinéraire <Arrow /></a>
              </Reveal>
            </div>
            <Reveal delay={0.1} className="cloc__map">
              <iframe title={`Carte : ${contact.address}`} src={`https://www.google.com/maps?q=${q}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            </Reveal>
          </div>
        </section>
      )}

      <section className="cvis section">
        <div className="wrap">
          <Reveal className="cvis__box">
            <img className="cvis__bg" src={photos.classroom.src} alt="" loading="lazy" decoding="async" />
            <Book className="cvis__ic" />
            <div className="cvis__tx">
              <h2 className="h-md">Et si nous nous rencontrions ?</h2>
              <p>Découvrez notre établissement, échangez avec notre équipe et imaginez le parcours de votre enfant avec nous.</p>
            </div>
            <a className="btn btn--gold" href="#formulaire">Organiser une visite <Arrow /></a>
          </Reveal>
        </div>
      </section>
    </>
  )
}
