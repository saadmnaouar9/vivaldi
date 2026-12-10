import { Link } from 'react-router-dom'
import { school, cycles, nav } from '../data/school'
import { Instagram, Pin, Phone, Mail, WhatsApp, Facebook } from './Icons'

export default function Footer() {
  const { contact, instagram, facebook } = school
  const hasContact = contact.address || contact.phone || contact.email
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <Link to="/" className="footer__logo" aria-label="Accueil"><img src="/images/logo-light.png" alt="Logo Groupe Scolaire Vivaldi" width="160" height="160" loading="lazy" /></Link>
            <p>{school.name}. {school.tagline} : un lieu où se rencontrent l’art, la science et la transmission.</p>
            <div className="social">
              <a href={instagram.url} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${instagram.handle}`}><Instagram /></a>
              {facebook?.url ? <a href={facebook.url} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook /></a> : <span className="is-off" role="img" aria-label="Facebook (bientôt disponible)"><Facebook /></span>}
              {contact.whatsapp ? <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsApp /></a> : <span className="is-off" role="img" aria-label="WhatsApp (bientôt disponible)"><WhatsApp /></span>}
              {contact.email ? <a href={`mailto:${contact.email}`} aria-label={`E-mail ${contact.email}`}><Mail /></a> : <span className="is-off" role="img" aria-label="E-mail (bientôt disponible)"><Mail /></span>}
            </div>
          </div>
          <div>
            <h4>Navigation</h4>
            <ul>
              {nav.map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}
              <li><Link to="/pre-inscription">Pré-inscription</Link></li>
            </ul>
          </div>
          <div>
            <h4>Nos cycles</h4>
            <ul>{cycles.map((c) => <li key={c.slug}><Link to={`/cycles/${c.slug}`}>{c.name}</Link></li>)}</ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              {contact.address && <li className="ci"><Pin /><span>{contact.address}</span></li>}
              {contact.phone && <li className="ci"><Phone /><a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a></li>}
              {contact.email && <li className="ci"><Mail /><a href={`mailto:${contact.email}`}>{contact.email}</a></li>}
              <li className="ci"><Instagram /><a href={instagram.url} target="_blank" rel="noopener noreferrer">{instagram.handle}</a></li>
              {!hasContact && <li><Link to="/contact" className="footer__pending" style={{ display: 'block' }}>Écrivez-nous depuis la page contact</Link></li>}
            </ul>
          </div>
        </div>
        <div className="footer__bar">
          <span>© {new Date().getFullYear()} {school.name}. Tous droits réservés.</span>
          <a href={school.website} target="_blank" rel="noopener noreferrer">vivaldi-galilee-jm.com</a>
        </div>
      </div>
    </footer>
  )
}
