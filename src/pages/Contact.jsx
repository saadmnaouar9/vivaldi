import { school } from '../data/school'
import PageHero from '../components/PageHero'
import ContactForm from '../components/ContactForm'
import { Reveal, Stagger, Item } from '../components/Motion'
import { Pin, Phone, Mail, Instagram } from '../components/Icons'
import Seo from '../components/Seo'

export default function Contact() {
  const { contact, instagram } = school
  return (
    <>
      <Seo title="Contact" description="Contactez l’administration du Groupe Scolaire Galilée – Vivaldi – Jean Mermoz." />
      <PageHero title="Contact" gold={['Contact']} lead="Une question, une visite à organiser ? Écrivez-nous, nous vous répondrons avec plaisir." />
      <section className="section">
        <div className="wrap cols" style={{ gridTemplateColumns: '1.3fr 1fr' }}>
          <Reveal><ContactForm kind="contact" /></Reveal>
          <Stagger className="contact-side">
            {contact.address && <Item className="cside"><Pin /><div><b>Adresse</b><span>{contact.address}</span></div></Item>}
            {contact.phone && <Item className="cside"><Phone /><div><b>Téléphone</b><a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a></div></Item>}
            {contact.email && <Item className="cside"><Mail /><div><b>E-mail</b><a href={`mailto:${contact.email}`}>{contact.email}</a></div></Item>}
            <Item className="cside"><Instagram /><div><b>Instagram</b><a href={instagram.url} target="_blank" rel="noopener noreferrer">{instagram.handle}</a></div></Item>
          </Stagger>
        </div>
      </section>
    </>
  )
}
