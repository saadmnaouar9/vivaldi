const base = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
const I = (d) => (props) => <svg {...base} {...props}>{d}</svg>
export const Arrow = I(<path d="M5 12h14M13 6l6 6-6 6" />)
export const Check = I(<path d="M4 12.5l5 5L20 6.5" />)
export const Close = I(<path d="M6 6l12 12M18 6L6 18" />)
export const Chevron = I(<path d="M9 6l6 6-6 6" />)
export const Left = I(<path d="M15 6l-6 6 6 6" />)
export const Expand = I(<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />)
export const Info = I(<><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8v.01" /></>)
export const Pin = I(<><path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>)
export const Phone = I(<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />)
export const Mail = I(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>)
export const Instagram = I(<><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".6" fill="currentColor" /></>)
export const Palette = I(<><path d="M12 3a9 9 0 100 18c1.4 0 2-1 1.5-2-.6-1.3.2-2.5 1.6-2.5H17a4 4 0 004-4c0-5-4-9.5-9-9.5z" /><circle cx="7.5" cy="11" r="1" /><circle cx="10" cy="7" r="1" /><circle cx="14.5" cy="7" r="1" /></>)
export const Atom = I(<><circle cx="12" cy="12" r="1.6" /><ellipse cx="12" cy="12" rx="9" ry="3.8" /><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" /></>)
export const Book = I(<path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2m0-14c2-1.5 5-2 8-2v14c-3 0-6 .5-8 2m0-14v14" />)
export const Heart = I(<path d="M12 20s-7.5-4.6-7.5-10A4.5 4.5 0 0112 7.3 4.5 4.5 0 0119.5 10c0 5.4-7.5 10-7.5 10z" />)
export const Users = I(<><circle cx="9" cy="8" r="3.2" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /><circle cx="17" cy="9" r="2.5" /><path d="M17 14c2.5 0 4.5 2 4.5 5" /></>)
export const Laptop = I(<><rect x="5" y="5" width="14" height="10" rx="1.5" /><path d="M2.5 19h19" /></>)
export const Ball = I(<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" /></>)
export const Spark = I(<path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4L12 3zM18.5 16l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z" />)

/** Decorative concentric rings + stars, inspired by the crest's circular layout (not the logo itself). */
export function Rings({ className, draw }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" className={className} aria-hidden="true">
      <circle cx="100" cy="100" r="96" strokeWidth="1" strokeDasharray={draw ? 604 : undefined} />
      <circle cx="100" cy="100" r="74" strokeWidth="0.8" strokeDasharray="2 6" />
      <circle cx="100" cy="100" r="52" strokeWidth="1" />
      <circle cx="100" cy="4" r="3.5" fill="currentColor" stroke="none" />
      <circle cx="196" cy="100" r="2.2" fill="currentColor" stroke="none" />
    </svg>
  )
}
export const Pause = I(<path d="M8 5v14M16 5v14" />)
export const Play = I(<path d="M7 4.5l12 7.5-12 7.5z" />)
export const Pen = I(<path d="M4 20l1-4L16.5 4.5a2 2 0 013 3L8 19l-4 1zM14 7l3 3" />)
export const Clock = I(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.2 2" /></>)
export const Calendar = I(<><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" /></>)
export const Send = I(<path d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z" />)
export const User = I(<><circle cx="12" cy="8" r="3.6" /><path d="M4.5 20c0-4 3.4-6.5 7.5-6.5s7.5 2.5 7.5 6.5" /></>)
export const Cap = I(<><path d="M2.5 9.5L12 5l9.5 4.5L12 14 2.5 9.5z" /><path d="M6.5 11.8v4.2c0 1.2 2.5 2.5 5.5 2.5s5.5-1.3 5.5-2.5v-4.2M21.5 9.5V15" /></>)
export const Star = I(<path d="M12 3.5l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.9l6.1-.8L12 3.5z" />)
export const Bulb = I(<><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z" /></>)
export const Doc = I(<><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></>)
export const Arc = ({ className }) => (
  <svg className={className} viewBox="0 0 400 400" fill="none" aria-hidden="true"><path d="M-20 360C60 120 220 20 420 40" stroke="currentColor" strokeWidth="1.5" pathLength="1" /></svg>
)
export const WhatsApp = I(<><path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4-1l-4.5 1z" /><path d="M9 8.5c.2 3 2.7 5.6 5.8 6.2l1.2-1.4-2-1-.9.7a4 4 0 01-1.9-1.9l.7-.9-1-2L9 8.5z" /></>)
export const Facebook = I(<path d="M14 8.5h2.5V5H14a3.5 3.5 0 00-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.4l.6-3.5H14V8.8c0-.2.1-.3.3-.3z" />)
