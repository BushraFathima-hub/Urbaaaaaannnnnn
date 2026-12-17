"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react"

/**
 * TuckPileFooter
 *
 * A dark sticky-reveal editorial footer with a tactile stack of service snapshots,
 * a helpline note card, and an inspection protocol card tucked behind the link panel.
 * Hovering or focusing lifts a print out of the pile; clicking opens its destination.
 */

export interface TuckLink {
  label: string
  href: string
  current?: boolean
  badge?: string
}

export interface TuckColumn {
  title: string
  links: TuckLink[]
}

export interface TuckPhoto {
  src: string
  alt: string
  position?: string
  href?: string
  cta?: string
}

export interface TuckPileFooterProps {
  brandName?: string
  headline?: [string, string]
  intro?: string
  photos?: TuckPhoto[]
  note?: string[]
  noteHref?: string
  noteCta?: string
  sketchHref?: string
  sketchCta?: string
  email?: string
  onStickerClick?: () => void
  columns?: TuckColumn[]
  tagline?: [string, string, string]
  height?: string
  className?: string
  style?: CSSProperties
}

const DEFAULT_PHOTOS: TuckPhoto[] = [
  { src: "/images/srv-ro-purifier.webp", alt: "Native M2 Smart RO water purifier", position: "50% 45%", href: "/services/native-m2-smart-ro", cta: "Native M2 RO" },
  { src: "/images/srv-salon-facial-treatment.webp", alt: "Clinical facial treatment at home", position: "50% 35%", href: "/services/clinical-hydra-facial-salon", cta: "Clinical Facial" },
  { src: "/images/srv-smart-lock.webp", alt: "Native Smart Lock installed on oak door", position: "50% 38%", href: "/services/home-security-locks-and-doorbells", cta: "Smart Lock" },
  { src: "/images/srv-deep-clean.webp", alt: "Deep home cleaning service", position: "50% 50%", href: "/services/full-home-deep-cleaning", cta: "Deep Cleaning" },
]

const DEFAULT_COLUMNS: TuckColumn[] = [
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About us", href: "/about" },
      { label: "Terms & conditions", href: "/terms" },
      { label: "Privacy policy", href: "/privacy" },
    ],
  },
  {
    title: "For customers",
    links: [
      { label: "All services", href: "/services", badge: "49" },
      { label: "My bookings", href: "/bookings" },
      { label: "Contact desk", href: "/contact" },
    ],
  },
  {
    title: "Professionals",
    links: [
      { label: "Register as a pro", href: "/careers#apply" },
      { label: "Partner standards", href: "/careers#standards" },
    ],
  },
]

// #region pile
export type CardKind = "photo" | "note" | "sketch"

export interface PileCard {
  id: string
  kind: CardKind
  photo?: number
  cx: number
  ncx: number
  rest: number
  nrest: number
  lift: number
  nlift: number
  rr: number
  lr: number
  dx: number
  z: number
}

export const ASPECT = 1.6

export const PILE: PileCard[] = [
  { id: "purifier", kind: "photo", photo: 0, cx: 0.137, ncx: 0.17, rest: 0.75, nrest: 0.62, lift: 1.56, nlift: 1.45, rr: 3, lr: -3, dx: 0, z: 1 },
  { id: "salon", kind: "photo", photo: 1, cx: 0.268, ncx: 0.31, rest: 0.42, nrest: 0.38, lift: 1.5, nlift: 1.4, rr: -14, lr: -5, dx: 0, z: 2 },
  { id: "note", kind: "note", cx: 0.44, ncx: 0.46, rest: 0.82, nrest: 0.98, lift: 1.52, nlift: 1.55, rr: 3, lr: 4, dx: 0, z: 3 },
  { id: "checklist", kind: "sketch", cx: 0.565, ncx: 0.6, rest: 0.54, nrest: 0.46, lift: 1.72, nlift: 1.5, rr: -3, lr: 5, dx: 0.02, z: 5 },
  { id: "lock", kind: "photo", photo: 2, cx: 0.703, ncx: 0.73, rest: 1.02, nrest: 0.86, lift: 2.0, nlift: 1.62, rr: -4, lr: 5, dx: 0.17, z: 4 },
  { id: "clean", kind: "photo", photo: 3, cx: 0.872, ncx: 0.8, rest: 0.72, nrest: 0.6, lift: 1.55, nlift: 1.45, rr: 9, lr: 13, dx: -0.05, z: 6 },
]

export function leanFor(offset: number, cw: number) {
  const o = Math.max(-1, Math.min(1, offset))
  return { tilt: o * 2.4, shift: o * cw * 0.035 }
}
// #endregion

const CSS =
  ".tpf-wrap{position:relative;z-index:0}" +
  "@media (min-width: 768px) and (min-height: 640px){.tpf-wrap{position:sticky;bottom:0;z-index:0}}" +
  ".tpf-root{position:relative;box-sizing:border-box;width:100%;display:flex;flex-direction:column;overflow:hidden;container-type:inline-size;" +
  "font-family:'Manrope','Inter',-apple-system,BlinkMacSystemFont,sans-serif;-webkit-font-smoothing:antialiased;--cw:clamp(118px,17.9cqw,240px)}" +
  ".tpf-root *,.tpf-root *::before,.tpf-root *::after{box-sizing:border-box}" +
  ".tpf-top{position:relative;flex:1 0 auto;display:flex;flex-direction:column;min-height:calc(var(--cw) * 2.05)}" +
  ".tpf-copy{position:relative;z-index:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,40%);gap:32px;padding:44px 32px 0}" +
  ".tpf-h{margin:0;font-family:'DM Serif Display',Georgia,serif;font-weight:400;font-size:clamp(30px,3.3cqw,48px);line-height:1.1;letter-spacing:-0.015em;color:#faf8f4}" +
  ".tpf-h span{display:block}" +
  ".tpf-p{margin:0;max-width:460px;font-size:clamp(14px,1.35cqw,16px);line-height:1.55;color:#a1a1aa;font-weight:400}" +
  ".tpf-stage{position:relative;flex:1 0 auto;min-height:calc(var(--cw) * 1.18);clip-path:inset(-200vh -200vw 0 -200vw);z-index:1}" +
  ".tpf-card{--cx:var(--wcx);--rest:var(--wrest);--lift:var(--wlift);position:absolute;left:calc(var(--cx) * 100% - var(--cw) / 2);" +
  "bottom:calc((var(--rest) - 1.6) * var(--cw));width:var(--cw);height:calc(var(--cw) * 1.6);margin:0;padding:0;border:0;background:none;" +
  "cursor:pointer;z-index:var(--z);transform:translate(0,0) rotate(calc(var(--rr) * 1deg));" +
  "transition:transform .62s cubic-bezier(.22,.8,.24,1),opacity .5s ease;-webkit-tap-highlight-color:transparent;outline:none}" +
  ".tpf-root:not(.is-in) .tpf-card{transform:translate(0,calc((var(--rest) + .12) * var(--cw))) rotate(calc(var(--rr) * 1deg))}" +
  ".tpf-root.is-intro .tpf-card{transition-duration:.78s;transition-delay:calc(var(--i) * 95ms + 120ms)}" +
  ".tpf-card.is-up{z-index:30;transform:translate(calc(var(--dx) * var(--cw) + var(--shift,0px)),calc((var(--rest) - var(--lift)) * var(--cw))) rotate(calc(var(--lr) * 1deg + var(--tilt,0deg)))}" +
  ".tpf-card.is-settling{z-index:20}" +
  ".tpf-face{position:absolute;inset:0;display:block;padding:calc(var(--cw) * .032);background:#faf8f4;border-radius:10px;" +
  "box-shadow:0 1px 0 rgba(255,255,255,.06),0 12px 28px -8px rgba(0,0,0,.68);transition:box-shadow .6s ease;overflow:hidden}" +
  ".tpf-card.is-up .tpf-face{box-shadow:0 2px 0 rgba(255,255,255,.08),0 26px 48px -12px rgba(0,0,0,.84)}" +
  ".tpf-card:focus-visible .tpf-face{outline:2px solid #2563eb;outline-offset:4px}" +
  ".tpf-img{display:block;width:100%;height:100%;max-width:none;object-fit:cover;border-radius:6px;background:#27272a;user-select:none;-webkit-user-drag:none}" +
  ".tpf-pill{position:absolute;left:50%;top:calc(var(--cw) * .08);transform:translate(-50%,-4px);opacity:0;pointer-events:none;" +
  "padding:5px 10px;border-radius:999px;background:rgba(20,20,22,0.88);border:1px solid rgba(255,255,255,0.2);backdrop-filter:blur(8px);" +
  "color:#faf8f4;font-size:11px;font-weight:600;white-space:nowrap;transition:opacity .25s ease,transform .25s ease}" +
  ".tpf-card.is-up .tpf-pill{opacity:1;transform:translate(-50%,0)}" +
  ".tpf-note .tpf-face{background:#1c1c20;padding:0;border-radius:10px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08),0 10px 26px -8px rgba(0,0,0,.72)}" +
  ".tpf-holes{position:absolute;left:10%;right:10%;top:calc(var(--cw) * .06);display:flex;justify-content:space-between}" +
  ".tpf-holes i{display:block;width:calc(var(--cw) * .028);height:calc(var(--cw) * .028);border-radius:50%;background:#141416;box-shadow:inset 0 1px 1px rgba(0,0,0,.85)}" +
  ".tpf-hand{position:absolute;left:10%;right:8%;top:calc(var(--cw) * .19);margin:0;transform:rotate(1.5deg);transform-origin:0 0;" +
  "font-family:'Manrope','Inter',sans-serif;font-weight:600;font-size:calc(var(--cw) * .058);line-height:1.68;color:#faf8f4;text-align:left}" +
  ".tpf-hand span{display:block;white-space:nowrap}.tpf-hand span:first-child{color:#34d399;font-size:calc(var(--cw) * .05);letter-spacing:.06em;text-transform:uppercase;margin-bottom:2px}" +
  ".tpf-sketch .tpf-face{padding:0;background:#191b1f;border-radius:10px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08),0 12px 28px -8px rgba(0,0,0,.7)}" +
  ".tpf-sketch .tpf-face svg{display:block;width:100%;height:100%;max-width:none;border-radius:10px}" +
  ".tpf-sticker{position:absolute;z-index:31;left:calc(var(--cx) * 100% - var(--cw) * .38);width:calc(var(--cw) * .48);height:calc(var(--cw) * .48);" +
  "bottom:calc(var(--cw) * -.68);display:block;padding:0;border:0;background:none;cursor:pointer;transform:translate(0,0) rotate(-10deg);transition:transform .55s cubic-bezier(.3,1.35,.5,1);" +
  "--cx:var(--wcx);outline:none;-webkit-tap-highlight-color:transparent}" +
  ".tpf-sticker.is-up{transform:translate(0,calc(var(--cw) * -.76)) rotate(-4deg);transition-delay:.12s}" +
  ".tpf-sticker.is-up:hover{transform:translate(0,calc(var(--cw) * -.84)) rotate(4deg);transition-delay:0s}" +
  ".tpf-sticker svg{display:block;width:100%;height:100%;max-width:none;overflow:visible;filter:drop-shadow(0 8px 14px rgba(0,0,0,.55))}" +
  ".tpf-sticker:focus-visible svg{outline:2px solid #2563eb;outline-offset:4px;border-radius:12px}" +
  ".tpf-bottom{position:relative;z-index:2;display:grid;grid-template-columns:calc(48% - 24px) repeat(3,minmax(0,1fr));column-gap:20px;" +
  "padding:48px 32px 64px;background:#141416;border-top:1px solid rgba(255,255,255,.08)}" +
  ".tpf-brand{grid-column:1;grid-row:1;display:flex;flex-direction:column;justify-content:space-between;gap:36px;min-height:100%}" +
  ".tpf-mark{display:inline-flex;align-items:center;gap:10px;width:fit-content;color:#faf8f4;text-decoration:none;outline:none;border-radius:10px}" +
  ".tpf-mark:focus-visible{outline:2px solid #2563eb;outline-offset:4px}" +
  ".tpf-mark-badge{width:32px;height:32px;border-radius:10px;background:#faf8f4;color:#141416;display:grid;place-items:center;font-size:12px;font-weight:700;letter-spacing:-.02em}" +
  ".tpf-mark-name{font-family:'DM Serif Display',Georgia,serif;font-size:20px;color:#faf8f4;letter-spacing:-.01em}" +
  ".tpf-tag{margin:0;font-family:'DM Serif Display',Georgia,serif;font-weight:400;font-size:clamp(20px,1.95cqw,26px);line-height:1.25;letter-spacing:-0.01em;color:#faf8f4}" +
  ".tpf-tag span{display:block}.tpf-tag span:last-child{color:#a1a1aa}" +
  ".tpf-col{min-width:0}" +
  ".tpf-ct{margin:0 0 14px;font-size:11px;line-height:14px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#a1a1aa}" +
  ".tpf-ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:7px}" +
  ".tpf-a{position:relative;display:inline-flex;align-items:center;gap:7px;padding:2px 0;font-size:14px;line-height:18px;color:#f4f4f5;text-decoration:none;" +
  "outline:none;border-radius:2px;transition:color .25s ease}" +
  ".tpf-a>b{font-weight:500;position:relative}" +
  ".tpf-a>b::after{content:'';position:absolute;left:0;right:0;bottom:-2px;height:1px;background:currentColor;transform:scaleX(0);transform-origin:100% 50%;" +
  "transition:transform .4s cubic-bezier(.22,.8,.24,1)}" +
  ".tpf-a:hover>b::after,.tpf-a:focus-visible>b::after{transform:scaleX(1);transform-origin:0 50%}" +
  ".tpf-a:focus-visible{outline:2px solid #2563eb;outline-offset:3px}" +
  ".tpf-a[aria-current]{color:#a1a1aa}.tpf-a[aria-current]>b::after{transform:scaleX(1);opacity:.6}" +
  ".tpf-badge{display:inline-grid;place-items:center;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#2563eb;color:#fff;font-size:10px;line-height:1;font-weight:600}" +
  ".tpf-copy,.tpf-bottom{transition:opacity .7s ease,transform .7s cubic-bezier(.22,.8,.24,1)}" +
  ".tpf-root:not(.is-in) .tpf-copy,.tpf-root:not(.is-in) .tpf-bottom .tpf-col,.tpf-root:not(.is-in) .tpf-brand{opacity:0;transform:translateY(14px)}" +
  ".tpf-bottom .tpf-col,.tpf-brand{transition:opacity .7s ease,transform .7s cubic-bezier(.22,.8,.24,1);transition-delay:calc(var(--i) * 80ms + 250ms)}" +
  "@container (max-width: 900px){.tpf-copy{grid-template-columns:minmax(0,1fr) minmax(0,46%);padding:36px 24px 0}.tpf-bottom{padding:40px 24px 64px}" +
  ".tpf-ul{gap:4px}.tpf-ct{margin-bottom:10px}}" +
  "@container (max-width: 759px){.tpf-root{--cw:clamp(100px,29cqw,180px)}" +
  ".tpf-card{--cx:var(--ncx);--rest:var(--nrest);--lift:var(--nlift)}.tpf-sticker{--cx:var(--ncx)}" +
  ".tpf-top{min-height:0}.tpf-copy{grid-template-columns:1fr;gap:14px;padding:40px 20px 0}.tpf-note{z-index:7}.tpf-p{max-width:none}" +
  ".tpf-stage{min-height:calc(var(--cw) * 1.5)}.tpf-hand{font-size:max(9.5px,calc(var(--cw) * .065));line-height:1.5;left:8%;right:6%;top:calc(var(--cw) * .16)}" +
  ".tpf-bottom{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:20px;row-gap:32px;padding:36px 20px 72px}" +
  ".tpf-brand{grid-column:1 / -1;grid-row:auto;min-height:0;gap:20px;order:9}}" +
  "@media (prefers-reduced-motion: reduce){.tpf-card,.tpf-sticker,.tpf-copy,.tpf-bottom .tpf-col,.tpf-brand,.tpf-a>b::after,.tpf-face,.tpf-pill{transition:none!important}}"

function ServiceBlueprintCard() {
  return (
    <svg viewBox="0 0 200 320" aria-hidden="true">
      <rect x="0" y="0" width="200" height="320" rx="10" fill="#181a20" />
      <g fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2">
        <rect x="16" y="18" width="168" height="284" rx="8" />
        <line x1="16" y1="54" x2="184" y2="54" />
        <line x1="16" y1="228" x2="184" y2="228" />
      </g>
      <circle cx="32" cy="36" r="5" fill="#10b981" />
      <text x="44" y="40" fontFamily="Manrope, sans-serif" fontSize="10" fontWeight="600" fill="#faf8f4" letterSpacing="0.8">
        UC VISIT PROTOCOL
      </text>

      <g fontFamily="Manrope, sans-serif" fontSize="11" fill="#d4d4d8">
        <circle cx="32" cy="84" r="6" fill="rgba(37,99,235,0.22)" stroke="#3b82f6" strokeWidth="1.4" />
        <path d="M29 84 l2 2 l4 -4" fill="none" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="46" y="88">4-Digit Start OTP</text>

        <circle cx="32" cy="118" r="6" fill="rgba(16,185,129,0.2)" stroke="#10b981" strokeWidth="1.4" />
        <path d="M29 118 l2 2 l4 -4" fill="none" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="46" y="122">Fixed Rate Card</text>

        <circle cx="32" cy="152" r="6" fill="rgba(16,185,129,0.2)" stroke="#10b981" strokeWidth="1.4" />
        <path d="M29 152 l2 2 l4 -4" fill="none" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="46" y="156">Police Verified Pro</text>

        <circle cx="32" cy="186" r="6" fill="rgba(16,185,129,0.2)" stroke="#10b981" strokeWidth="1.4" />
        <path d="M29 186 l2 2 l4 -4" fill="none" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="46" y="190">Sealed Tool Kit</text>
      </g>

      <rect x="28" y="246" width="144" height="38" rx="8" fill="rgba(37,99,235,0.16)" stroke="rgba(59,130,246,0.45)" strokeWidth="1.2" />
      <text x="100" y="263" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="10" fontWeight="600" fill="#93c5fd">
        30-DAY WARRANTY
      </text>
      <text x="100" y="277" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="9.5" fill="#e4e4e7">
        Rs. 10,000 Damage Cover
      </text>
    </svg>
  )
}

function WarrantySupportSticker() {
  return (
    <svg viewBox="0 0 150 150" aria-hidden="true">
      <circle cx="75" cy="75" r="56" fill="#faf8f4" stroke="#141416" strokeWidth="4" />
      <circle cx="75" cy="75" r="48" fill="#2563eb" />
      <path
        d="M52 60 h46 a5 5 0 0 1 5 5 v24 a5 5 0 0 1 -5 5 h-46 a5 5 0 0 1 -5 -5 v-24 a5 5 0 0 1 5 -5 z"
        fill="#faf8f4"
      />
      <path
        d="M48 63 l27 20 l27 -20"
        fill="none"
        stroke="#2563eb"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="108" cy="44" r="14" fill="#10b981" stroke="#faf8f4" strokeWidth="3.5" />
      <path
        d="M102 44 l4 4 l8 -8"
        fill="none"
        stroke="#faf8f4"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function TuckPileFooter({
  brandName = "Urban Company",
  headline = ["Precision care,", "at your doorstep."],
  intro = "From clinical salon rituals and deep home cleaning to inverter AC servicing and Native smart hardware. Every visit is backed by fixed upfront rates, verified specialists, and a 30-day warranty.",
  photos = DEFAULT_PHOTOS,
  note = ["UC Helpline", "7 AM to 10 PM daily", "1800-123-4567", "Tap for support desk"],
  noteHref = "/contact",
  noteCta = "Contact Desk",
  sketchHref = "/about#standards",
  sketchCta = "Visit Protocol",
  email = "care@urbancompany.com",
  onStickerClick,
  columns = DEFAULT_COLUMNS,
  tagline = ["Fixed upfront rates.", "Verified professionals.", "30-day warranty."],
  height = "600px",
  className,
  style,
}: TuckPileFooterProps) {
  const router = useRouter()
  const root = useRef(null as HTMLElement | null)
  const stage = useRef(null as HTMLDivElement | null)
  const cards = useRef([] as (HTMLElement | null)[])
  const [inView, setInView] = useState(false)
  const [arriving, setArriving] = useState(true)
  const [hover, setHover] = useState(null as number | null)
  const [focus, setFocus] = useState(null as number | null)
  const [pinned, setPinned] = useState(null as number | null)
  const [settling, setSettling] = useState([] as number[])
  const timers = useRef(new Map() as Map<number, number>)
  const prevUp = useRef(new Set() as Set<number>)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce || typeof IntersectionObserver === "undefined") {
      setInView(true)
      setArriving(false)
      return
    }
    let t = 0
    const reveal = () => {
      setInView(true)
      t = window.setTimeout(() => setArriving(false), 1500)
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          reveal()
          io.disconnect()
        }
      },
      { threshold: 0.08 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      window.clearTimeout(t)
    }
  }, [])

  const isUp = (i: number) => inView && (hover === i || focus === i || pinned === i)

  const upKey = PILE.map((_, i) => (isUp(i) ? 1 : 0)).join("")
  useEffect(() => {
    const now = new Set() as Set<number>
    PILE.forEach((_, i) => {
      if (upKey[i] === "1") now.add(i)
    })
    prevUp.current.forEach((i) => {
      if (now.has(i)) return
      setSettling((s) => (s.includes(i) ? s : [...s, i]))
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
      const old = timers.current.get(i)
      if (old) window.clearTimeout(old)
      timers.current.set(
        i,
        window.setTimeout(() => {
          setSettling((s) => s.filter((x) => x !== i))
          timers.current.delete(i)
        }, 60)
      )
    })
    now.forEach((i) => {
      const old = timers.current.get(i)
      if (old) window.clearTimeout(old)
      timers.current.delete(i)
      const el = cards.current[i]
      if (el) {
        el.style.setProperty("--tilt", "0deg")
        el.style.setProperty("--shift", "0px")
      }
    })
    if (now.size) setSettling((s) => s.filter((x) => !now.has(x)))
    prevUp.current = now
  }, [upKey])

  useEffect(() => {
    const map = timers.current
    return () => map.forEach((t) => window.clearTimeout(t))
  }, [])

  const onMove = (e: RPointerEvent) => {
    if (e.pointerType !== "mouse") return
    const i = hover ?? pinned
    if (i == null) return
    const el = cards.current[i]
    if (!el) return
    const r = el.getBoundingClientRect()
    const cw = el.offsetWidth
    const { tilt, shift } = leanFor((e.clientX - (r.left + r.width / 2)) / cw, cw)
    el.style.setProperty("--tilt", tilt.toFixed(2) + "deg")
    el.style.setProperty("--shift", shift.toFixed(1) + "px")
  }

  const enter = (i: number) => (e: RPointerEvent) => {
    if (e.pointerType === "mouse") setHover(i)
  }
  const leave = (i: number) => (e: RPointerEvent) => {
    if (e.pointerType === "mouse") setHover((h) => (h === i ? null : h))
  }

  const handleCardClick = (i: number, href?: string) => {
    if (href && (hover === i || pinned === i)) {
      router.push(href)
      return
    }
    setPinned((p) => (p === i ? null : i))
  }

  const noteIndex = PILE.findIndex((c) => c.kind === "note")
  const noteUp = isUp(noteIndex)
  const rootCls = ["tpf-root", inView ? "is-in" : "", inView && arriving ? "is-intro" : "", className || ""].filter(Boolean).join(" ")

  return (
    <div className="tpf-wrap">
      <style>{CSS}</style>
      <footer
        ref={root}
        className={rootCls}
        style={{ minHeight: height, background: "#141416", color: "#faf8f4", ...style }}
        aria-label="Site footer"
      >
        <div className="tpf-top">
          <div className="tpf-copy">
            <h2 className="tpf-h">
              <span>{headline[0]}</span>
              <span>{headline[1]}</span>
            </h2>
            <p className="tpf-p">{intro}</p>
          </div>

          <div className="tpf-stage" ref={stage} onPointerMove={onMove}>
            {PILE.map((c, i) => {
              const vars = {
                "--wcx": c.cx,
                "--ncx": c.ncx,
                "--wrest": c.rest,
                "--nrest": c.nrest,
                "--wlift": c.lift,
                "--nlift": c.nlift,
                "--rr": c.rr,
                "--lr": c.lr,
                "--dx": c.dx,
                "--z": c.z,
                "--i": i,
              } as CSSProperties
              const up = isUp(i)
              const cls = ["tpf-card", "tpf-" + c.kind, up ? "is-up" : "", !up && settling.includes(i) ? "is-settling" : ""].filter(Boolean).join(" ")
              const ph = c.kind === "photo" ? photos[c.photo ?? 0] : null
              const href = c.kind === "note" ? noteHref : c.kind === "sketch" ? sketchHref : ph?.href
              const ctaText = c.kind === "note" ? noteCta : c.kind === "sketch" ? sketchCta : ph?.cta
              const label =
                c.kind === "note"
                  ? "Open contact desk: " + note.join(", ")
                  : c.kind === "sketch"
                    ? "Open UC visit protocol standards"
                    : ph
                      ? `Open ${ph.alt}`
                      : "Open service"

              return (
                <button
                  key={c.id}
                  type="button"
                  ref={(el) => {
                    cards.current[i] = el
                  }}
                  className={cls}
                  style={vars}
                  aria-label={label}
                  onPointerEnter={enter(i)}
                  onPointerLeave={leave(i)}
                  onFocus={() => setFocus(i)}
                  onBlur={() => setFocus((f) => (f === i ? null : f))}
                  onClick={() => handleCardClick(i, href)}
                  onTransitionEnd={(e) => {
                    if (e.target === e.currentTarget && e.propertyName === "transform" && !e.currentTarget.classList.contains("is-up"))
                      setSettling((s) => (s.includes(i) ? s.filter((x) => x !== i) : s))
                  }}
                >
                  <span className="tpf-face">
                    {c.kind === "photo" && ph ? (
                      <img className="tpf-img" src={ph.src} alt="" width={420} height={672} loading="lazy" decoding="async" draggable={false} style={{ maxWidth: "none", objectPosition: ph.position || "50% 50%" }} />
                    ) : null}
                    {c.kind === "note" ? (
                      <>
                        <span className="tpf-holes" aria-hidden="true">
                          {Array.from({ length: 9 }, (_, k) => (
                            <i key={k} />
                          ))}
                        </span>
                        <span className="tpf-hand" aria-hidden="true">
                          {note.map((l, k) => (
                            <span key={k}>{l}</span>
                          ))}
                        </span>
                      </>
                    ) : null}
                    {c.kind === "sketch" ? <ServiceBlueprintCard /> : null}
                    {ctaText ? <span className="tpf-pill" aria-hidden="true">{ctaText} →</span> : null}
                  </span>
                </button>
              )
            })}
            <button
              type="button"
              className={"tpf-sticker" + (noteUp ? " is-up" : "")}
              style={{ "--wcx": PILE[noteIndex].cx, "--ncx": PILE[noteIndex].ncx } as CSSProperties}
              aria-label={`Contact ${brandName} support (${email})`}
              tabIndex={noteUp ? 0 : -1}
              onPointerEnter={enter(noteIndex)}
              onPointerLeave={leave(noteIndex)}
              onFocus={() => setFocus(noteIndex)}
              onBlur={() => setFocus((f) => (f === noteIndex ? null : f))}
              onClick={() => {
                if (onStickerClick) {
                  onStickerClick()
                } else {
                  router.push(noteHref)
                }
              }}
            >
              <WarrantySupportSticker />
            </button>
          </div>
        </div>

        <div className="tpf-bottom">
          <div className="tpf-brand" style={{ "--i": 0 } as CSSProperties}>
            <Link className="tpf-mark" href="/" aria-label={brandName + ", back to top"}>
              <span className="tpf-mark-badge">UC</span>
              <span className="tpf-mark-name">{brandName}</span>
            </Link>
            <p className="tpf-tag">
              <span>{tagline[0]}</span>
              <span>{tagline[1]}</span>
              <span>{tagline[2]}</span>
            </p>
          </div>
          {columns.map((col, ci) => (
            <nav className="tpf-col" key={col.title} aria-label={col.title} style={{ "--i": ci + 1 } as CSSProperties}>
              <p className="tpf-ct">{col.title}</p>
              <ul className="tpf-ul">
                {col.links.map((l) => {
                  const isExternal = l.href.startsWith("http") || l.href.startsWith("tel:") || l.href.startsWith("mailto:")
                  return (
                    <li key={l.label}>
                      {isExternal ? (
                        <a
                          className="tpf-a"
                          href={l.href}
                          aria-current={l.current ? "page" : undefined}
                          target={l.href.startsWith("http") ? "_blank" : undefined}
                          rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        >
                          <b>{l.label}</b>
                          {l.badge ? <span className="tpf-badge">{l.badge}</span> : null}
                        </a>
                      ) : (
                        <Link
                          className="tpf-a"
                          href={l.href}
                          aria-current={l.current ? "page" : undefined}
                        >
                          <b>{l.label}</b>
                          {l.badge ? <span className="tpf-badge">{l.badge}</span> : null}
                        </Link>
                      )}
                    </li>
                  )
                })}
              </ul>
            </nav>
          ))}
        </div>
      </footer>
    </div>
  )
}
