import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Item, ease } from './Motion'
import { Arrow, Rings } from './Icons'

const curtain = { hidden: { clipPath: 'inset(100% 0% 0% 0%)' }, show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.1, ease, delay: 0.1 } } }
const rise = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease, delay: 0.55 } } }

/** Poster card. `photo` optional: without it, a navy panel with rings + icon keeps the grid aligned. */
export default function TileCard({ logo, photo, pos = '50% 40%', icon: Ic, t, d, n, tag, to }) {
  return (
    <Item className={`pcard ${logo ? 'pcard--logo' : ''} ${to ? 'is-link' : ''}`} tabIndex={to ? -1 : 0}>
      {to && <Link to={to} className="pcard__a" aria-label={`Découvrir : ${t}`} />}
      <motion.div className={`pcard__bg ${photo || logo ? '' : 'is-plain'}`} variants={curtain}>
        {logo ? <img className="pcard__logo" src={logo.src} alt={logo.alt} width={logo.w} height={logo.h} loading="lazy" decoding="async" /> : photo ? <img src={photo.src} srcSet={`${photo.sm} 480w, ${photo.src} 1200w`} sizes="(max-width: 900px) 100vw, 420px" alt={photo.alt} loading="lazy" decoding="async" style={{ objectPosition: pos }} /> : <><Rings className="pcard__rings" /><Ic className="pcard__big" /></>}
      </motion.div>
      <motion.span className="pcard__n" variants={rise}>{n}</motion.span>
      <motion.span className="pcard__ic" variants={rise}><Ic /></motion.span>
      <div className="pcard__c">
        <span className="pcard__bar" />
        {tag && <small className="pcard__tag">{tag}</small>}
        <h3>{t}</h3>
        <p>{d}</p>
        <span className="pcard__go"><Arrow /></span>
      </div>
    </Item>
  )
}
