import { Link } from 'react-router-dom'
import { school } from '../data/school'
import PageHero from '../components/PageHero'
import ContactForm from '../components/ContactForm'
import { Reveal, SplitText, Stagger, Item } from '../components/Motion'
import { Pin, Phone, Mail, Instagram, Arrow } from '../components/Icons'
import Seo from '../components/Seo'

export default function Contact() {
  const { contact, instagram } = school
  const ways = [
    contact.address && { icon: Pin, k: 'Adresse', v: contact.address },
    contact.phone && { icon: Phone, k: 'Téléphone', v: contact.phone, href: `tel:${contact.phone.replace(/\s/g, '')}` },
    contact.email && { icon: Mail, k: 'E-mail', v: contact.email, href: `mailto:${contact.email}` },
    { icon: Instagram, k: 'Instagram', v: instagram.handle, href: instagram.url, ext: true },
  ].filter(Boolean)
  return (
    <>
      <Seo title="Contact" description="Contactez l’administration du Groupe Scolaire Galilée – Vivaldi – Jean Mermoz." />
      <PageHero title="Contact" gold={['Contact']} lead="Une question, une visite à organiser ? Écrivez-nous, nous vous répondrons avec plaisir." />
      <section className="section cpage">
        <div className="wrap cpage__grid">
          <div className="cpage__ways">
            <Reveal><div className="eyebrow">Nous joindre</div></Reveal>
            <SplitText as="h2" inView className="h-md" text="Choisissez votre canal." gold={['canal.']} />
            <Stagger as="ul" className="cways" gap={0.12}>
              {ways.map((w) => {
                const Row = w.href ? 'a' : 'div'
                const props = w.href ? { href: w.href, ...(w.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {}) } : {}
                return (
                  <Item as="li" key={w.k}>
                    <Row className="cways__row" {...props}>
                      <span className="cways__ic" aria-hidden="true"><w.icon /></span>
                      <span className="cways__tx"><small>{w.k}</small><b>{w.v}</b></span>
                      {w.href && <Arrow />}
                    </Row>
                  </Item>
                )
              })}
              <Item as="li">
                <Link className="cways__row" to="/pre-inscription">
                  <span className="cways__ic" aria-hidden="true"><Arrow /></span>
                  <span className="cways__tx"><small>Nouvelle famille ?</small><b>Pré-inscription</b></span>
                  <Arrow />
                </Link>
              </Item>
            </Stagger>
          </div>
          <Reveal delay={0.1} className="cpage__form">
            <div className="eyebrow">Formulaire</div>
            <h2 className="h-md">Écrivez-nous.</h2>
            <ContactForm kind="contact" />
          </Reveal>
        </div>
      </section>
    </>
  )
}
