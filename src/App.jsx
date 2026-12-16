import { useMemo, useState } from 'react'
import { FLAVORS, TOPPINGS } from './data'

const MAX_FLAVORS = 3
const MAX_TOPPINGS = 4
const MAX_QTY = 3
const STEPS = [
  { id: 'flavors', label: 'Flavors' },
  { id: 'toppings', label: 'Toppings' },
  { id: 'checkout', label: 'Checkout' },
]

const money = (value) => `$${value.toFixed(2)}`

const IconGrid = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <rect x="3.5" y="3.5" width="7" height="7" rx="2" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="2" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="2" />
    <rect x="13.5" y="13.5" width="7" height="7" rx="2" />
  </svg>
)

const IconInstagram = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
  </svg>
)

const IconDribbble = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <circle cx="12" cy="12" r="8.5" />
    <path d="M5.4 8.2c4.4 1.5 9 1.1 12.7-1.1M6.3 16.6c2.9-4.6 7-6.4 11.8-4M9.2 4.1c3.2 4.2 5 8.9 5.5 15" />
  </svg>
)

const IconX = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
    <path d="M4.5 4.5l15 15M19.5 4.5l-15 15" />
  </svg>
)

const IconCart = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M3 5h2l2.2 10.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.55L21 8H6" />
    <circle cx="9.5" cy="20" r="1.2" />
    <circle cx="18" cy="20" r="1.2" />
  </svg>
)

const IconPin = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M12 21s6-5.3 6-10a6 6 0 1 0-12 0c0 4.7 6 10 6 10Z" />
    <circle cx="12" cy="11" r="2.2" />
  </svg>
)

const IconCheck = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7" />
  </svg>
)

const IconArrow = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
)

function OptionList({ items, selected, onToggle, limit, label }) {
  const chosen = Object.keys(selected).length

  return (
    <div className="options" role="group" aria-label={label}>
      {items.map((item, index) => {
        const isOn = Boolean(selected[item.id])
        const isFull = !isOn && chosen >= limit

        return (
          <button
            key={item.id}
            type="button"
            className={`option${isOn ? ' is-on' : ''}${isFull ? ' is-dim' : ''}`}
            style={{ '--i': index }}
            aria-pressed={isOn}
            disabled={isFull}
            onClick={() => onToggle(item.id)}
          >
            <span className="option__dot" style={{ backgroundColor: item.color }} aria-hidden="true" />
            <span className="option__name">{item.name}</span>
            <span className="option__check" aria-hidden="true">
              <IconCheck />
            </span>
          </button>
        )
      })}
    </div>
  )
}

function ChosenList({ rows, onOpenFlavors }) {
  if (!rows.length) {
    return (
      <div className="empty">
        <p>Your cup is empty.</p>
        <button type="button" className="text-link" onClick={onOpenFlavors}>
          Choose a flavor <IconArrow />
        </button>
      </div>
    )
  }

  return (
    <div className="options options--static" aria-label="Everything in your cup">
      {rows.map((row, index) => (
        <div className="option is-on" style={{ '--i': index }} key={row.id}>
          <span className="option__dot" style={{ backgroundColor: row.color }} aria-hidden="true" />
          <span className="option__name">{row.name}</span>
          {row.qty > 1 && <span className="option__qty">×{row.qty}</span>}
          <span className="option__check" aria-hidden="true">
            <IconCheck />
          </span>
        </div>
      ))}
    </div>
  )
}

const IMG_V = '9' // bump when baked swirl/topping art changes: same filenames would hit the browser cache

const SWIRL_META = {
  solo: { x: 527, y: 87, w: 454, h: 324 },
  full: { x: 522, y: 74, w: 499, h: 348 },
}

const TOPPING_META = {
  granola: { x: 587, y: 141, w: 332, h: 217 },
  'fresh-mango': { x: 549, y: 161, w: 444, h: 243 },
  'coconut-flakes': { x: 789, y: 223, w: 172, h: 136 },
  raspberries: { x: 525, y: 251, w: 492, h: 156 },
  honey: { x: 610, y: 120, w: 390, h: 250 },
  'cacao-nibs': { x: 587, y: 141, w: 332, h: 217 },
}

// where the stream lands and where each swirl rises from
const TIPS = [
  { x: 727, y: 95, ox: 771, oy: 410 },
  { x: 832, y: 78, ox: 872, oy: 408 },
  { x: 858, y: 252, ox: 872, oy: 408 },
]

function shade(hex, t) {
  const n = parseInt(hex.slice(1), 16)
  const target = t > 0 ? 255 : 0
  const k = Math.abs(t)
  const mix = (c) => Math.round(c + (target - c) * k)
  return `#${[mix((n >> 16) & 255), mix((n >> 8) & 255), mix(n & 255)]
    .map((c) => c.toString(16).padStart(2, '0'))
    .join('')}`
}

function Toppings({ toppings, idp }) {
  return toppings.map((topping, index) => {
    const meta = TOPPING_META[topping.id]
    if (!meta) return null
    return (
      <g
        key={topping.id}
        className="scene__topping"
        style={{ '--i': index }}
        filter={`url(#${idp}-drop)`}
      >
        <image
          href={`/images/topping-${topping.id}.webp?v=${IMG_V}`}
          x={meta.x}
          y={meta.y}
          width={meta.w}
          height={meta.h}
        />
      </g>
    )
  })
}

function OrderScene({ flavors, toppings, anim, idp }) {
  const pouring = anim && flavors[anim.slot]?.id === anim.id ? anim : null
  const poured = pouring ? FLAVORS.find((flavor) => flavor.id === anim.id) : null
  const tip = pouring ? TIPS[pouring.slot] : null

  const layer = (flavor, slot, masks = [], pose = 'full') => {
    const meta = SWIRL_META[pose]
    const spot = TIPS[slot]
    const isPouring = pouring?.slot === slot
    let art = (
      <image href={`/images/swirl-${flavor.id}-${pose}.webp?v=${IMG_V}`} x={meta.x} y={meta.y} width={meta.w} height={meta.h} />
    )
    for (const mask of masks) art = <g key={mask} mask={`url(#${idp}-${mask})`}>{art}</g>
    return (
      <g
        key={`${slot}-${flavor.id}-${isPouring ? anim.n : 0}`}
        className={`scene__layer${isPouring ? ' is-pouring' : ''}`}
        style={{ '--ox': `${spot.ox}px`, '--oy': `${spot.oy}px` }}
      >
        {art}
      </g>
    )
  }

  return (
    <svg className="scene" viewBox="0 0 1540 910" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${idp}-split-top`} x1="0" y1="200" x2="0" y2="310" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <linearGradient id={`${idp}-split-bottom`} x1="0" y1="200" x2="0" y2="310" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#000" />
          <stop offset="1" stopColor="#fff" />
        </linearGradient>
        <mask id={`${idp}-top`} maskUnits="userSpaceOnUse" x="0" y="0" width="1540" height="910">
          <rect width="1540" height="910" fill={`url(#${idp}-split-top)`} />
        </mask>
        <mask id={`${idp}-bottom`} maskUnits="userSpaceOnUse" x="0" y="0" width="1540" height="910">
          <rect width="1540" height="910" fill={`url(#${idp}-split-bottom)`} />
        </mask>
        <mask id={`${idp}-seam`} maskUnits="userSpaceOnUse" x={SWIRL_META.full.x} y={SWIRL_META.full.y} width={SWIRL_META.full.w} height={SWIRL_META.full.h}>
          <image href={`/images/seam.webp?v=${IMG_V}`} x={SWIRL_META.full.x} y={SWIRL_META.full.y} width={SWIRL_META.full.w} height={SWIRL_META.full.h} />
        </mask>
        <filter id={`${idp}-drop`} x="-50%" y="-50%" width="200%" height="220%">
          <feDropShadow dx="0" dy="3" stdDeviation="2.2" floodColor="#150c2b" floodOpacity="0.32" />
        </filter>
        <linearGradient id={`${idp}-tube`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0.45" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0.06" />
          <stop offset="1" stopColor="#000" stopOpacity="0.22" />
        </linearGradient>
      </defs>

      <image href="/images/scene-empty.webp" x="0" y="0" width="1540" height="910" />

      {poured && tip && (
        <g key={`stream-${anim.n}`} className="scene__stream" style={{ transformOrigin: `${tip.x}px 0px` }}>
          <rect x={tip.x - 8} y="-12" width="16" height={tip.y + 90} rx="8" fill={poured.color} />
          <rect x={tip.x - 8} y="-12" width="16" height={tip.y + 90} rx="8" fill={`url(#${idp}-tube)`} />
          <rect x={tip.x + 3.5} y="-12" width="3.5" height={tip.y + 90} rx="1.75" fill={shade(poured.color, -0.35)} opacity="0.45" />
        </g>
      )}

      {flavors.length === 1 && layer(flavors[0], 0, [], 'solo')}
      {flavors.length >= 2 && layer(flavors[0], 0)}
      {flavors.length === 2 && layer(flavors[1], 1, ['seam'])}
      {flavors.length === 3 && layer(flavors[2], 2, ['seam', 'bottom'])}
      {flavors.length === 3 && layer(flavors[1], 1, ['seam', 'top'])}

      {flavors.length > 0 && <Toppings toppings={toppings} idp={idp} />}
    </svg>
  )
}

export default function App() {
  const [step, setStep] = useState('flavors')
  const [flavors, setFlavors] = useState({ mango: 1, strawberry: 1 })
  const [toppings, setToppings] = useState({})
  const [anim, setAnim] = useState(null)
  const [orderCode] = useState(() => `YOK-${Math.floor(1000 + Math.random() * 9000)}`)

  const flavorRows = useMemo(
    () =>
      FLAVORS.filter((flavor) => flavors[flavor.id]).map((flavor) => ({
        ...flavor,
        qty: flavors[flavor.id],
        kind: 'flavor',
      })),
    [flavors],
  )

  const toppingRows = useMemo(
    () =>
      TOPPINGS.filter((topping) => toppings[topping.id]).map((topping) => ({
        ...topping,
        qty: toppings[topping.id],
        kind: 'topping',
      })),
    [toppings],
  )

  const rows = [...flavorRows, ...toppingRows]
  const flavorPortions = flavorRows.reduce((total, row) => total + row.qty, 0)
  const toppingPortions = toppingRows.reduce((total, row) => total + row.qty, 0)
  const price = flavorPortions
    ? 4.5 + (flavorPortions - 1) * 3.5 + toppingPortions * 0.9
    : 0
  const weight = flavorPortions ? 90 + flavorPortions * 45 + toppingPortions * 12.5 : 0
  const calories = flavorPortions ? 130 + flavorPortions * 70 + toppingPortions * 30 : 0

  const headingLines =
    step === 'flavors'
      ? ['Build', 'your cup']
      : step === 'toppings'
        ? ['Add', 'toppings']
        : ['Your cup', 'is ready']

  const canContinue = flavorRows.length > 0
  const ctaLabel =
    step === 'flavors'
      ? 'Next: toppings'
      : step === 'toppings'
        ? 'Next: checkout'
        : `Pay ${money(price)}`

  const flavorWord = flavorRows.length === 1 ? 'flavor' : 'flavors'
  const toppingWord = toppingRows.length === 1 ? 'topping' : 'toppings'
  const metaLeft =
    step === 'flavors'
      ? 'Pick up to 3 flavors'
      : step === 'toppings'
        ? 'Pick up to 4 toppings'
        : `${flavorRows.length} ${flavorWord} · ${toppingRows.length} ${toppingWord}`
  const metaRight = step === 'flavors' ? '$2.25 / 50 g' : step === 'toppings' ? 'from $0.80' : 'Ready in ~5 min'

  function toggleFlavor(id) {
    if (flavors[id]) {
      setFlavors((current) => {
        const next = { ...current }
        delete next[id]
        return next
      })
      setAnim(null)
      return
    }
    if (Object.keys(flavors).length >= MAX_FLAVORS) return
    // slot = position of the new flavor in the cup (data order)
    const slot = FLAVORS.slice(0, FLAVORS.findIndex((flavor) => flavor.id === id)).filter((flavor) => flavors[flavor.id]).length
    setFlavors((current) => ({ ...current, [id]: 1 }))
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setAnim(calm ? null : (current) => ({ slot, id, n: (current?.n ?? 0) + 1 }))
  }

  function toggleTopping(id) {
    setToppings((current) => {
      if (current[id]) {
        const next = { ...current }
        delete next[id]
        return next
      }
      if (Object.keys(current).length >= MAX_TOPPINGS) return current
      return { ...current, [id]: 1 }
    })
  }

  function changeQty(kind, id, delta) {
    const update = kind === 'flavor' ? setFlavors : setToppings
    update((current) => {
      const nextQty = Math.min((current[id] ?? 0) + delta, MAX_QTY)
      if (nextQty <= 0) {
        const next = { ...current }
        delete next[id]
        return next
      }
      return { ...current, [id]: nextQty }
    })
  }

  function removeItem(kind, id) {
    const update = kind === 'flavor' ? setFlavors : setToppings
    update((current) => {
      const next = { ...current }
      delete next[id]
      return next
    })
  }

  function go(nextStep) {
    if (nextStep !== 'flavors' && flavorRows.length === 0) return
    setStep(nextStep)
  }

  function next() {
    if (step === 'flavors' && flavorRows.length > 0) setStep('toppings')
    if (step === 'toppings' && flavorRows.length > 0) setStep('checkout')
    if (step === 'checkout' && price > 0) setStep('paid')
  }

  function reset() {
    setFlavors({})
    setToppings({})
    setAnim(null)
    setStep('flavors')
    document.getElementById('order')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function scrollToOrder() {
    document.getElementById('order')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const stepIsDone = (id) =>
    (id === 'flavors' && step !== 'flavors') ||
    (id === 'toppings' && (step === 'checkout' || step === 'paid')) ||
    (id === 'checkout' && step === 'paid')

  return (
    <>
      <a className="skip" href="#order">
        Skip to order
      </a>

      <section className="order" id="order">
        <div className="order__bg" aria-hidden="true">
          <OrderScene idp="d" flavors={flavorRows} toppings={toppingRows} anim={anim} />
        </div>

        <div className="order__inner">
          <header className="topbar">
            <a className="logo" href="#order" aria-label="yokō, back to the top">
              yokō
            </a>

            <div className="dock">
              <button type="button" className="dock__btn" onClick={scrollToOrder} aria-label="Start your order">
                <IconGrid />
              </button>
              <a
                className="dock__btn dock__social"
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="yokō on Instagram"
              >
                <IconInstagram />
              </a>
              <a
                className="dock__btn dock__social"
                href="https://dribbble.com"
                target="_blank"
                rel="noreferrer"
                aria-label="yokō on Dribbble"
              >
                <IconDribbble />
              </a>
              <a
                className="dock__btn dock__social"
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="yokō on X"
              >
                <IconX />
              </a>
              <button
                type="button"
                className="dock__btn is-active"
                onClick={() => {
                  if (flavorRows.length) setStep('checkout')
                  scrollToOrder()
                }}
                aria-label={`Cart, ${rows.length} items`}
              >
                <IconCart />
              </button>
            </div>

            <a
              className="locate"
              href="https://www.google.com/maps/search/?api=1&query=Canggu+Bali"
              target="_blank"
              rel="noreferrer"
              aria-label="Find yokō Canggu on the map"
            >
              <IconPin />
            </a>
          </header>

          <div className="order__body">
            <div className="order__left">
              <h1 className="headline" key={step}>
                {headingLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h1>

              <div className="order__cup" aria-hidden="true">
                <OrderScene idp="m" flavors={flavorRows} toppings={toppingRows} anim={anim} />
              </div>

              {step === 'flavors' && (
                <OptionList
                  items={FLAVORS}
                  selected={flavors}
                  onToggle={toggleFlavor}
                  limit={MAX_FLAVORS}
                  label="Choose up to three flavors"
                />
              )}

              {step === 'toppings' && (
                <OptionList
                  items={TOPPINGS}
                  selected={toppings}
                  onToggle={toggleTopping}
                  limit={MAX_TOPPINGS}
                  label="Choose up to four toppings"
                />
              )}

              {(step === 'checkout' || step === 'paid') && (
                <ChosenList rows={rows} onOpenFlavors={() => setStep('flavors')} />
              )}

              <p className="meta">
                <span>{metaLeft}</span>
                <span>{metaRight}</span>
              </p>
            </div>

            <div className="order__right">
              {step === 'paid' ? (
                <div className="receipt" role="status">
                  <span className="receipt__tag">Paid · #{orderCode}</span>
                  <p className="receipt__title">Your cup is ready.</p>
                  <p className="receipt__copy">
                    Pick it up at yokō Canggu in about five minutes. We&apos;ll have it waiting at the counter.
                  </p>
                  <div className="receipt__meta">
                    <span>{Math.round(weight)} g</span>
                    <span>{Math.round(calories)} kcal</span>
                    <span>{rows.length} items</span>
                  </div>
                  <button type="button" className="cta cta--dark" onClick={reset}>
                    Build another cup <IconArrow />
                  </button>
                </div>
              ) : (
                <>
                  <span className="stat">
                    {weight ? `${Math.round(weight)} g · ${Math.round(calories)} kcal` : '0 g · 0 kcal'}
                  </span>
                  <p className="price" key={price}>{money(price)}</p>
                  <button
                    type="button"
                    className="cta"
                    onClick={next}
                    disabled={!canContinue || (step === 'checkout' && price === 0)}
                  >
                    {ctaLabel} <IconArrow />
                  </button>

                  <div className="summary">
                    <p className="summary__label">{step === 'checkout' ? 'Order' : 'Your cup'}</p>
                    {!rows.length && <p className="summary__empty">Nothing swirled yet.</p>}
                    {rows.map((row) => (
                      <div className="summary__row" key={row.id}>
                        <span className="summary__dot" style={{ backgroundColor: row.color }} aria-hidden="true" />
                        <span className="summary__name">{row.name}</span>
                        {row.qty > 1 && <span className="summary__qty">×{row.qty}</span>}
                        <button
                          type="button"
                          className="summary__btn"
                          onClick={() => changeQty(row.kind, row.id, -1)}
                          aria-label={`One less ${row.name}`}
                        >
                          −
                        </button>
                        <button
                          type="button"
                          className="summary__btn"
                          onClick={() => changeQty(row.kind, row.id, 1)}
                          disabled={row.qty >= MAX_QTY}
                          aria-label={`One more ${row.name}`}
                        >
                          +
                        </button>
                        <button
                          type="button"
                          className="summary__btn summary__btn--x"
                          onClick={() => removeItem(row.kind, row.id)}
                          aria-label={`Remove ${row.name}`}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="order__foot">
            <p className="pickup">
              <span>Pick-up at yokō Canggu</span>
              <span>~5 min</span>
            </p>

            <nav className="steps" aria-label="Order steps">
              {STEPS.map((item) => {
                const isActive = step === item.id
                const isDone = stepIsDone(item.id)
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`step${isActive ? ' is-active' : ''}${isDone ? ' is-done' : ''}`}
                    onClick={() => go(item.id)}
                    aria-current={isActive ? 'step' : undefined}
                    disabled={item.id !== 'flavors' && flavorRows.length === 0}
                  >
                    {isDone && <IconCheck />} {item.label}
                  </button>
                )
              })}
            </nav>
          </div>
        </div>
      </section>

      <div className="ribbon" aria-hidden="true">
        <div className="ribbon__track">
          {Array.from({ length: 8 }).flatMap((_, copy) =>
            ['Churned fresh daily', 'Canggu, Bali', 'Plant-based swirls', 'Pick-up in 5'].map((text) => (
              <span className="ribbon__item" key={`${copy}-${text}`}>
                {text}
              </span>
            )),
          )}
        </div>
      </div>

      <section className="section section--menu" id="menu">
        <div className="shell">
          <div className="menu__head">
            <div>
              <p className="eyebrow">The swirls</p>
              <h2>
                Six flavors.
                <br />
                <em>One small cup.</em>
              </h2>
            </div>
            <div className="menu__aside">
              <p className="lede">
                Churned to order, priced by weight, topped with whatever you like. Pick up at our
                walk-up counter in Canggu — or build your cup right here and skip the line.
              </p>
              <a className="btn btn--cream" href="#order">
                Build your cup <IconArrow />
              </a>
            </div>
          </div>

          <div className="flavor-grid">
            {FLAVORS.map((flavor, index) => (
              <article className="flavor" key={flavor.id}>
                <span className="flavor__index">{String(index + 1).padStart(2, '0')}</span>
                <span
                  className="flavor__blob"
                  style={{ '--c': flavor.color }}
                  aria-hidden="true"
                />
                <h3>{flavor.name}</h3>
                <p>{flavor.note}</p>
                <span className="flavor__price">50 g · $2.25</span>
              </article>
            ))}
          </div>

          <div className="how">
            <div className="how__item">
              <span className="how__num">01</span>
              <p>
                <strong>Swirl it</strong>
                Pick up to three flavors, $2.25 per 50 g.
              </p>
            </div>
            <div className="how__item">
              <span className="how__num">02</span>
              <p>
                <strong>Top it</strong>
                Four toppings, from $0.80 each.
              </p>
            </div>
            <div className="how__item">
              <span className="how__num">03</span>
              <p>
                <strong>Grab it</strong>
                Pay in one screen, pick up in about five minutes.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--visit" id="visit">
        <div className="shell visit">
          <div>
            <p className="eyebrow eyebrow--dark">Visit</p>
            <h2>
              Made in Canggu.
              <br />
              <em>Churned to order.</em>
            </h2>
            <p className="lede">
              A small walk-up counter off Batu Bolong. No queues, no printed menus — just cold yogurt,
              ripe fruit and a cup with your name on it.
            </p>
            <a
              className="btn btn--dark"
              href="https://www.google.com/maps/search/?api=1&query=Canggu+Bali"
              target="_blank"
              rel="noreferrer"
            >
              Get directions <IconArrow />
            </a>
          </div>

          <div className="visit__card">
            <div className="visit__row">
              <span>Address</span>
              <strong>Jl. Pantai Batu Bolong 42, Canggu, Bali</strong>
            </div>
            <div className="visit__row">
              <span>Hours</span>
              <strong>Daily · 10:00 — 22:00</strong>
            </div>
            <div className="visit__row">
              <span>Pick-up</span>
              <strong>About 5 minutes after you pay</strong>
            </div>
            <div className="visit__row">
              <span>Price</span>
              <strong>$2.25 / 50 g · toppings from $0.80</strong>
            </div>
            <a className="btn btn--cream" href="#order">
              Start an order <IconArrow />
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="shell">
          <div className="footer__top">
            <div>
              <p className="footer__logo">yokō</p>
              <p className="footer__tag">Premium frozen yogurt · Canggu, Bali</p>
            </div>
            <nav className="footer__nav" aria-label="Footer">
              <a href="#order">Order</a>
              <a href="#menu">Flavors</a>
              <a href="#visit">Visit</a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                Instagram
              </a>
            </nav>
          </div>
          <div className="footer__bottom">
            <span>© 2026 yokō. A fictional brand.</span>
            <span>Design study after a shot by Kris Anfalova.</span>
          </div>
        </div>
      </footer>
    </>
  )
}
