import styles from './OurServicesContent.module.scss'

// Layout values come straight from the Figma frame "Our services" (1440px canvas).
// x / y / w are design pixels; y is relative to the top of each band. The stylesheet
// scales everything with the viewport. Artwork is fixed (exported from Figma) and is
// matched to the CMS entries by order.

const HERO = {
  grid: { src: '/images/services/hero-grid.svg', x: 55, y: 11, w: 1304 },
  scribble: { src: '/images/services/hero-scribble.svg', x: 966.057, y: 243.064, w: 52 },
  illustration: { src: '/images/services/hero-illustration.svg', x: 1048.27, y: 466.675, w: 217 },
  accents: [
    { src: '/images/services/hero-objects.svg', x: 285.751, y: 473.503, w: 47 },
    { src: '/images/services/hero-isolation.svg', x: 312.53, y: 211, w: 48 },
  ],
}

// One band per service. `h` is the visible height of the band.
const BANDS = [
  {
    theme: 'light',
    h: 615.43,
    grid: { src: '/images/services/s2-grid.svg', x: 170.07, y: 57, w: 651 },
    scribble: { src: '/images/services/s2-scribble.svg', x: 654.779, y: 355.08, w: 44 },
    illustration: { src: '/images/services/s2-illustration.svg', x: 115, y: 408, w: 257 },
    titleX: 158.65,
    titleY: 197.89,
    bodyY: 197.89,
  },
  {
    theme: 'dark',
    h: 609.57,
    grid: { src: '/images/services/s3-grid.svg', x: 170.07, y: 57, w: 651 },
    scribble: { src: '/images/services/s3-scribble.svg', x: 207.776, y: 224, w: 50 },
    illustration: { src: '/images/services/s3-illustration.svg', x: 481.727, y: 370.89, w: 309 },
    titleX: 158.65,
    titleY: 257.89,
    bodyY: 197.89,
  },
  {
    theme: 'light',
    h: 740.43,
    grid: { src: '/images/services/s4-grid.svg', x: 170.07, y: 57, w: 651 },
    scribble: { src: '/images/services/s4-scribble.svg', x: 584.113, y: 169.75, w: 47 },
    illustration: { src: '/images/services/s4-illustration.svg', x: 128, y: 401, w: 402 },
    titleX: 158.65,
    titleY: 197.89,
    bodyY: 217.89,
  },
  {
    theme: 'dark',
    h: 609.57,
    grid: { src: '/images/services/s5-grid.svg', x: 170.07, y: 57, w: 651 },
    scribble: { src: '/images/services/s5-scribble.svg', x: 226.47, y: 157.69, w: 50 },
    illustration: { src: '/images/services/s5-illustration.svg', x: 515.71, y: 280.89, w: 239 },
    titleX: 83.66,
    titleY: 191.58,
    bodyY: 197.89,
  },
]

const BODY_X = 874.97
const BUTTON_X = 870.19
const BUTTON_Y = 469.75

const DEFAULTS = {
  heroTitle: 'Creative thinking.\nIntelligent technology.',
  heroCopy:
    'We combine our understanding of brands, people and businesses with intelligent technology to create solutions that make a difference.',
  heroButtonLabel: 'Book a call',
}

const Lines = ({ text }) =>
  String(text || '')
    .split('\n')
    .map((line, i, all) => (
      <span key={i}>
        {line}
        {i < all.length - 1 && <br />}
      </span>
    ))

const Art = ({ item, className = '' }) => (
  <img
    className={`${styles.deco} ${styles.at} ${styles.wide} ${className}`}
    style={{ '--x': item.x, '--y': item.y, '--w': item.w }}
    src={item.src}
    alt=""
    aria-hidden="true"
  />
)

const BookButton = ({ href, label, x, y }) => (
  <a
    className={`${styles.button} ${styles.at}`}
    style={{ '--x': x, '--y': y }}
    href={href || '#'}
    target="_blank"
    rel="noopener noreferrer"
  >
    {label}
  </a>
)

const OurServicesContent = ({ heroTitle, heroCopy, heroButtonLabel, sections, bookDemoUrl }) => {
  const services = (sections || []).slice(0, BANDS.length)

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={`${styles.band} ${styles.dark}`}>
        <div className={styles.inner}>
          <div className={styles.canvas} style={{ '--h': 753 }}>
            <Art item={HERO.grid} />
            <Art item={HERO.scribble} />
            <Art item={HERO.illustration} className={styles.keep} />
            {HERO.accents.map((item) => (
              <Art key={item.src} item={item} />
            ))}

            <h1 className={`${styles.heroTitle} ${styles.at} ${styles.wide}`} style={{ '--x': 0, '--y': 274.96, '--w': 1429 }}>
              <Lines text={heroTitle || DEFAULTS.heroTitle} />
            </h1>
            <p className={`${styles.heroCopy} ${styles.at} ${styles.wide}`} style={{ '--x': 429, '--y': 473.85, '--w': 566.89 }}>
              {heroCopy || DEFAULTS.heroCopy}
            </p>
            <BookButton
              href={bookDemoUrl}
              label={heroButtonLabel || DEFAULTS.heroButtonLabel}
              x={640}
              y={624}
            />
          </div>
        </div>
      </section>

      {/* Services */}
      {services.map((service, index) => {
        const band = BANDS[index]

        return (
          <section key={`${service.title}-${index}`} className={`${styles.band} ${styles[band.theme]}`}>
            <div className={styles.inner}>
              <div className={styles.canvas} style={{ '--h': band.h }}>
                <Art item={band.grid} />
                <Art item={band.scribble} />
                <Art item={band.illustration} className={styles.keep} />

                <h2 className={`${styles.title} ${styles.at} ${styles.wide}`} style={{ '--x': band.titleX, '--y': band.titleY, '--w': 597.11 }}>
                  <Lines text={service.title} />
                </h2>

                <div className={`${styles.body} ${styles.at} ${styles.wide}`} style={{ '--x': BODY_X, '--y': band.bodyY, '--w': 459.03 }}>
                  {service.lead && <p className={styles.lead}>{service.lead}</p>}
                  {service.copy && <p className={styles.copy}>{service.copy}</p>}
                </div>

                <BookButton
                  href={bookDemoUrl}
                  label={service.buttonLabel || DEFAULTS.heroButtonLabel}
                  x={BUTTON_X}
                  y={BUTTON_Y}
                />
              </div>
            </div>
          </section>
        )
      })}
    </div>
  )
}

export default OurServicesContent
