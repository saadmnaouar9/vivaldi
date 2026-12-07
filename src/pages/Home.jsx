import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { school, cycles, photos, news } from '../data/school'
import { Reveal, Stagger, Item, SplitText, Counter, Photo, ease } from '../components/Motion'
import { Arrow, Rings, Palette, Atom, Book, Heart, Users, Laptop, Instagram, Ball, Spark, Left, Chevron, Pause, Play } from '../components/Icons'
import Gallery from '../components/Gallery'
import NewsEmpty from '../components/NewsEmpty'
import CtaBand from '../components/CtaBand'
import Seo from '../components/Seo'

const slides = [
  { photo: photos.lessonSlide, label: 'En classe', pos: '50% 45%' },
  { photo: photos.collabSlide, label: 'Travailler ensemble', pos: '50% 45%' },
  { photo: photos.artsSlide, label: 'Musique & arts', pos: '50% 50%' },
  { photo: photos.digitalSlide, label: 'Outils numériques', pos: '50% 45%' },
]
function Hero() {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [playing, setPlaying] = useState(true)
  const go = (d) => setI((v) => (v + d + slides.length) % slides.length)
  useEffect(() => {
    if (!playing || reduce) return
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 6500)
    return () => clearInterval(t)
  }, [playing, reduce, i])
  return (
    <section className="shero" aria-roledescription="carrousel" aria-label="Photos de l’école">
      <div className="shero__bg" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.img key={i} src={slides[i].photo.src} alt="" width={slides[i].photo.w} height={slides[i].photo.h} style={{ objectPosition: slides[i].pos }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.4, ease: 'easeInOut' }} fetchpriority={i === 0 ? 'high' : undefined} />
        </AnimatePresence>
        <div className="shero__shade" />
      </div>
      <div className="wrap shero__in">
        <motion.div className="eyebrow" initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.8, ease }}>{school.tagline}</motion.div>
        <SplitText text="Construisons aujourd’hui les réussites de demain." className="h-xl" delay={0.3} gold={['réussites']} />
        <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.9, ease }}>
          Au {school.name}, art, science et transmission se rencontrent pour accompagner chaque élève vers la confiance, la curiosité et la réussite.
        </motion.p>
        <motion.div className="hero__ctas" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: 0.9, ease }}>
          <Link to="/etablissement" className="btn btn--light">Découvrir notre école <Arrow /></Link>
          <Link to="/pre-inscription" className="btn btn--gold">Pré-inscription</Link>
        </motion.div>
      </div>
      <div className="wrap shero__ctrl">
        <div className="shero__cap" aria-live="polite"><b>0{i + 1}</b> / 0{slides.length} <span>{slides[i].label}</span></div>
        <div className="shero__btns">
          <div className="shero__dots">
            {slides.map((s, n) => <button key={s.label} onClick={() => setI(n)} aria-label={`Diapositive ${n + 1} : ${s.label}`} aria-current={n === i} className={n === i ? 'on' : ''} />)}
          </div>
          <button onClick={() => go(-1)} aria-label="Diapositive précédente"><Left /></button>
          <button onClick={() => setPlaying(!playing)} aria-label={playing ? 'Mettre en pause' : 'Lecture automatique'}>{playing ? <Pause /> : <Play />}</button>
          <button onClick={() => go(1)} aria-label="Diapositive suivante"><Chevron /></button>
        </div>
      </div>
    </section>
  )
}

function Intro() {
  return (
    <section className="section">
      <div className="wrap intro">
        <Reveal className="intro__media">
          <div className="intro__dots" />
          <Photo photo={photos.campusNew} sizes="(max-width: 900px) 90vw, 480px" style={{ aspectRatio: '4/5' }} imgStyle={{ objectPosition: '78% 50%' }} />
          <motion.div className="intro__badge" initial={{ scale: 0.6, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.5, duration: 0.9, ease }}>
            <span><i>Notre projet</i>Art, science &amp; transmission</span>
          </motion.div>
        </Reveal>
        <div>
          <Reveal><div className="eyebrow">Notre établissement</div></Reveal>
          <SplitText as="h2" inView className="h-lg" text="Un lieu où l’on apprend, crée et grandit ensemble." gold={['grandit']} />
          <Reveal delay={0.15} className="prose" style={{ marginTop: 28 }}>
            <p className="lead" style={{ maxWidth: 'none' }}>Le Groupe Scolaire Galilée – Vivaldi – Jean Mermoz réunit deux inspirations : l’art et la science, au service de la transmission.</p>
            <p>Un espace où se rencontrent la rigueur du savoir et la liberté de créer, pour que chaque élève développe ses talents et gagne en confiance.</p>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="pillars">{school.pillars.map((p) => <span key={p}>{p}</span>)}</div>
            <Link to="/etablissement" className="btn btn--ghost">Découvrir notre histoire <Arrow /></Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

const cycleImg = { maternelle: photos.arts, primaire: photos.lesson, college: photos.collab, lycee: photos.digital }
function Programs() {
  const [active, setActive] = useState(0)
  return (
    <section className="section section--cream" id="cycles">
      <div className="wrap">
        <div className="section-head section-head--row">
          <div>
            <Reveal><div className="eyebrow">Nos cycles</div></Reveal>
            <SplitText as="h2" inView className="h-lg" text="Un parcours pour chaque étape." gold={['étape.']} />
          </div>
          <Reveal><Link to="/cycles" className="link-arrow">Voir tous les cycles <Arrow /></Link></Reveal>
        </div>
        <Reveal className="acc" onMouseLeave={() => setActive(0)}>
          {cycles.map((c, i) => (
            <Link key={c.slug} to={`/cycles/${c.slug}`} className={`acc__p ${active === i ? 'is-on' : ''}`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} aria-label={`Découvrir le cycle ${c.name}`}>
              <img src={cycleImg[c.slug].src} alt="" loading="lazy" decoding="async" />
              <span className="acc__n" aria-hidden="true">0{i + 1}</span>
              <span className="acc__v" aria-hidden="true">{c.name}</span>
              <span className="acc__c">
                <small>{c.ages}</small>
                <h3>{c.name}</h3>
                <p>{c.short}</p>
                <span className="acc__go">Découvrir <Arrow /></span>
              </span>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

const strengths = [
  { icon: Palette, t: 'Inspiration artistique', d: 'L’art et la musique nourrissent l’imagination, l’expression et la sensibilité des élèves.' },
  { icon: Atom, t: 'Esprit scientifique', d: 'La curiosité, la rigueur et le goût de comprendre sont au cœur des apprentissages.' },
  { icon: Book, t: 'Transmission du savoir', d: 'Des enseignants engagés pour transmettre des connaissances solides et durables.' },
  { icon: Heart, t: 'Accompagnement', d: 'Un suivi attentif pour que chaque élève avance avec confiance, à son rythme.' },
  { icon: Users, t: 'Collaboration', d: 'Apprendre ensemble : projets, échanges et entraide entre élèves et enseignants.' },
  { icon: Laptop, t: 'Outils numériques', d: 'Des outils adaptés et accessibles pour soutenir l’apprentissage au quotidien.' },
]
function Why() {
  return (
    <section className="section">
      <div className="wrap why2">
        <div className="why2__head">
          <Reveal><div className="eyebrow">Pourquoi nous choisir</div></Reveal>
          <SplitText as="h2" inView className="h-lg" text="À la croisée de l’art, de la science et de la transmission." gold={['transmission.']} />
          <Reveal delay={0.15}><p className="lead" style={{ marginTop: 24 }}>Six engagements qui guident le quotidien de l’école et l’accompagnement de chaque élève.</p></Reveal>
          <Reveal delay={0.25} style={{ marginTop: 32 }}><Link to="/etablissement" className="btn btn--ghost">Notre établissement <Arrow /></Link></Reveal>
        </div>
        <Stagger as="ol" className="why2__list" gap={0.08}>
          {strengths.map(({ icon: Ic, t, d }, i) => (
            <Item as="li" className="why2__row" key={t}>
              <span className="why2__n">0{i + 1}</span>
              <div className="why2__b"><h3>{t}</h3><p>{d}</p></div>
              <span className="why2__ic"><Ic /></span>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

const lifeItems = [
  { t: 'Travailler ensemble', d: 'Projets, échanges et entraide au cœur de la classe.', img: photos.collab },
  { t: 'Musique & arts', d: 'L’inspiration créative, de Vivaldi à aujourd’hui.', img: photos.arts },
  { t: 'Outils numériques', d: 'Apprendre avec des supports modernes.', img: photos.digital },
  { t: 'Sport & bien-être', d: 'Bouger, coopérer et se dépasser dans un esprit d’équipe.', icon: Ball, img: photos.sport },
  { t: 'Fêtes, sorties & célébrations', d: 'Retrouvez les moments forts de l’année sur notre Instagram.', icon: Spark, img: photos.events, link: true },
]
function Life() {
  const [a, setA] = useState(0)
  const cur = lifeItems[a]
  return (
    <section className="section section--cream">
      <div className="wrap">
        <div className="section-head section-head--row">
          <div>
            <Reveal><div className="eyebrow">Vie scolaire &amp; activités</div></Reveal>
            <SplitText as="h2" inView className="h-lg" text="Une école qui vit au quotidien." gold={['vit']} />
          </div>
          <Reveal><Link to="/vie-scolaire" className="link-arrow">Explorer la vie scolaire <Arrow /></Link></Reveal>
        </div>
        <Reveal className="show">
          <div className="show__tabs" role="tablist" aria-label="Thèmes de la vie scolaire">
            {lifeItems.map((it, i) => (
              <button key={it.t} role="tab" aria-selected={a === i} className={`show__tab ${a === i ? 'is-on' : ''}`} onClick={() => setA(i)} onMouseEnter={() => setA(i)} onFocus={() => setA(i)}>
                <span className="show__n">0{i + 1}</span>
                <span className="show__tx"><b>{it.t}</b><em>{it.d}</em></span>
                <Arrow />
              </button>
            ))}
          </div>
          <div className="show__panel" role="tabpanel">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div key={a} className={`show__slide ${cur.img ? '' : 'is-plain'} ${a === 4 ? 'alt' : ''}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease }}>
                {cur.img ? <img src={cur.img.src} alt={cur.img.alt} loading="lazy" decoding="async" /> : <><Rings className="show__art" />{cur.icon && <cur.icon className="show__ic" />}</>}
                {cur.link && <a className="btn btn--gold show__cta" href={school.instagram.url} target="_blank" rel="noopener noreferrer"><Instagram style={{ width: 18, height: 18 }} /> Voir sur Instagram</a>}
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Impact() {
  const { instagram } = school
  return (
    <section className="section section--navy impact" aria-labelledby="impact-t">
      <img className="impact__bg" src="/images/community.jpg" alt="" width="1672" height="941" loading="lazy" decoding="async" />
      <div className="wrap impact__grid">
        <div>
          <Reveal><div className="eyebrow">Notre communauté</div></Reveal>
          <SplitText as="h2" inView className="h-lg" text="Une communauté qui nous suit et nous encourage." gold={['encourage.']} />
          <Reveal delay={0.1}><p className="lead" style={{ marginTop: 24 }}>Chaque jour, la vie de l’école se partage en images sur Instagram. Rejoignez-nous pour suivre les projets, les événements et les moments forts.</p></Reveal>
          <Reveal delay={0.2} style={{ marginTop: 32 }}><a className="btn btn--light" href={instagram.url} target="_blank" rel="noopener noreferrer">Suivre {instagram.handle} <Instagram /></a></Reveal>
        </div>
        <div>
          <Stagger className="counters">
            <Item className="counter"><Counter to={instagram.posts} /><span>publications partagées sur Instagram</span></Item>
            <Item className="counter"><Counter to={instagram.followers} /><span>abonnés à notre compte</span></Item>
          </Stagger>
          <p className="impact__note">Chiffres relevés sur le profil public {instagram.handle}.</p>
        </div>
      </div>
    </section>
  )
}

function NewsSection() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head section-head--row">
          <div>
            <Reveal><div className="eyebrow">Actualités</div></Reveal>
            <SplitText as="h2" inView className="h-lg" text="Les nouvelles de l’école." gold={['nouvelles']} />
          </div>
          <Reveal><Link to="/actualites" className="link-arrow">Toutes les actualités <Arrow /></Link></Reveal>
        </div>
        {news.length ? (
          <Stagger className="news">
            {news.slice(0, 3).map((n) => (
              <Item key={n.slug}>
                <article className="ncard">
                  <div className="frame frame--zoom"><img src={n.image} alt="" loading="lazy" /></div>
                  <div className="ncard__b">
                    <div className="ncard__m"><b>{n.category}</b><time dateTime={n.date}>{new Date(n.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</time></div>
                    <h3>{n.title}</h3><p>{n.excerpt}</p>
                    <Link to="/actualites" className="link-arrow">Lire la suite <Arrow /></Link>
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
  )
}

function GallerySection() {
  return (
    <section className="section section--cream">
      <div className="wrap">
        <div className="section-head">
          <Reveal><div className="eyebrow">Galerie</div></Reveal>
          <SplitText as="h2" inView className="h-lg" text="L’école en images." gold={['images.']} />
        </div>
        <Gallery />
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Seo description="Groupe Scolaire Galilée – Vivaldi – Jean Mermoz : entre inspiration, savoir et créativité. Découvrez notre établissement, nos cycles, la vie scolaire et préinscrivez votre enfant." />
      <Hero /><Intro /><Programs /><Why /><Life /><Impact /><NewsSection /><GallerySection /><CtaBand />
    </>
  )
}
