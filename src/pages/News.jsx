import { Link } from 'react-router-dom'
import { school, news, photos } from '../data/school'
import PageHero from '../components/PageHero'
import { Reveal, Stagger, Item } from '../components/Motion'
import { Arrow } from '../components/Icons'
import NewsEmpty from '../components/NewsEmpty'
import CtaBand from '../components/CtaBand'
import Seo from '../components/Seo'

export default function News() {
  return (
    <>
      <Seo title="Actualités & événements" description="Les actualités et événements du Groupe Scolaire Galilée – Vivaldi – Jean Mermoz." />
      <PageHero title="Actualités" gold={['Actualités']} lead="Annonces, projets et moments forts de la vie de l’école." crumbs={[]} />
      <section className="section">
        <div className="wrap">
          {news.length ? (
            <Stagger className="news">
              {news.map((n) => (
                <Item key={n.slug}>
                  <article className="ncard">
                    <div className="frame frame--zoom"><img src={n.image} alt="" loading="lazy" /></div>
                    <div className="ncard__b">
                      <div className="ncard__m"><b>{n.category}</b><time dateTime={n.date}>{new Date(n.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</time></div>
                      <h3>{n.title}</h3><p>{n.excerpt}</p>
                    </div>
                  </article>
                </Item>
              ))}
            </Stagger>
          ) : (
            <NewsEmpty />
          )}
        </div>
      </section>
      <CtaBand />
    </>
  )
}
