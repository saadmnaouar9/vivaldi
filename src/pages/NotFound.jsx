import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { Arrow } from '../components/Icons'

export default function NotFound() {
  return (
    <section className="nf">
      <Seo title="Page introuvable" description="Cette page n’existe pas." />
      <div className="eyebrow">Erreur 404</div>
      <h1 className="h-xl">Page <span className="gold">introuvable.</span></h1>
      <p className="lead">La page que vous cherchez n’existe pas ou a été déplacée.</p>
      <Link to="/" className="btn">Retour à l’accueil <Arrow /></Link>
    </section>
  )
}
