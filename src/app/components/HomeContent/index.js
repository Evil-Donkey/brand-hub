'use client'

import Link from 'next/link'
import Drop from '../Drop'
import styles from './HomeContent.module.scss'

// Layout values come straight from the Figma frame "Home" (1440px canvas).
// x / y / w are design pixels, y is relative to the top of each band. The stylesheet
// scales everything with the viewport (see --u). Copy, buttons, colours and the
// illustrations come from the CMS rows (matched by order); the decorative artwork
// below is fixed and exported from Figma.

const HERO = {
  h: 783,
  art: { x: 0, y: 82, w: 1430 },
  accents: [
    { src: '/images/home/hero-accent-spiral.svg', x: 840.53, y: 195.42, w: 47.47 },
    { src: '/images/home/hero-accent-bolt.svg', x: 1124.68, y: 438.54, w: 46.21 },
  ],
}

const BANDS = [
  {
    h: 751,
    grid: { src: '/images/home/s1-grid.svg', x: -14, y: 35, w: 848.61 },
    title: { x: 267.15, y: 214.26, w: 360, align: 'left' },
    body: { x: 816, y: 223.4, w: 491 },
    buttons: { x: 816.92, y: 520.3 },
    illustration: { x: 131.8, y: 473.7, w: 278.51 },
    accents: [
      { src: '/images/home/s1-objects.svg', x: 207.67, y: 183.9, w: 48 },
      { src: '/images/home/s1-scribble.svg', x: 585, y: 476, w: 43.38 },
    ],
  },
  {
    h: 733,
    grid: { src: '/images/home/s2-grid.svg', x: 552.89, y: 24, w: 893.99 },
    title: { x: 716.19, y: 244.07, w: 624, align: 'center' },
    body: { x: 114.11, y: 207.07, w: 506 },
    buttons: { x: 114.11, y: 544.95 },
    illustration: { x: 1065, y: 476, w: 320.34 },
    accents: [
      { src: '/images/home/s2-spark-v2.svg', x: 738.13, y: 213.36, w: 43.38 },
      { src: '/images/home/s2-bolt-v2.svg', x: 1300.69, y: 388.08, w: 46.21 },
    ],
  },
  {
    h: 733,
    grid: { src: '/images/home/s3-grid.svg', x: -57.11, y: 49, w: 893.99 },
    title: { x: 163.53, y: 148.84, w: 470, align: 'left' },
    body: { x: 816, y: 169.4, w: 491 },
    buttons: { x: 816.92, y: 456.3 },
    illustration: { x: 184, y: 395.4, w: 280 },
    accents: [
      { src: '/images/home/s3-spiral-v2.svg', x: 139.79, y: 432.7, w: 47.47 },
      { src: '/images/home/s3-spark-v2.svg', x: 599.61, y: 217.14, w: 46.71 },
    ],
  },
]

const Art = ({ item, className = '' }) => (
  <img
    className={`${styles.at} ${styles.wide} ${className}`}
    style={{ '--x': item.x, '--y': item.y, '--w': item.w }}
    src={item.src}
    alt=""
    aria-hidden="true"
  />
)

const CtaLink = ({ button }) => {
  const label = button.label || 'Find out more'
  const className = `cta__btn cta__btn--${button.style || 'dark'} ${styles.cta}`
  const isExternal = /^https?:\/\//i.test(button.url || '')

  if (isExternal) {
    return (
      <a className={className} href={button.url} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    )
  }
  return (
    <Link className={className} href={button.url || '/'}>
      {label}
    </Link>
  )
}

const HomeContent = ({ title, heroImage, heroMobileImage, rows, backgroundColor }) => {
  const bands = (rows || []).slice(0, BANDS.length)

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.band} style={{ backgroundColor: backgroundColor || '#231F20' }}>
        <div className={styles.inner}>
          <div className={styles.canvas} style={{ '--h': HERO.h }}>
            {title && <h1 className="visually-hidden">{title}</h1>}
            {heroMobileImage && (
              <img className={styles.heroMobile} src={heroMobileImage.mediaItemUrl} alt="" />
            )}
            {heroImage && (
              <img
                className={`${styles.at} ${styles.wide} ${styles.heroImage} ${heroMobileImage ? styles.heroDesktopOnly : ''}`}
                style={{ '--x': HERO.art.x, '--y': HERO.art.y, '--w': HERO.art.w }}
                src={heroImage.mediaItemUrl}
                alt=""
              />
            )}
            <div className={styles.art}>
              {HERO.accents.map((item) => (
                <Art key={item.src} item={item} />
              ))}
            </div>
          </div>
        </div>
        <Drop colour={bands[0]?.backgroundColour || '#ffffff'} />
      </section>

      {/* Content bands */}
      {bands.map((row, i) => {
        const spec = BANDS[i]
        const { backgroundColour, textColour, dropColour, seoTitle, copy, image, buttons } = row

        return (
          <section
            key={i.toString()}
            className={styles.band}
            style={{ backgroundColor: backgroundColour, color: textColour }}
          >
            <div className={styles.inner}>
              <div className={styles.canvas} style={{ '--h': spec.h }}>
                <div className={styles.art}>
                  <Art item={spec.grid} />
                  {spec.accents.map((item) => (
                    <Art key={item.src} item={item} />
                  ))}
                </div>

                {seoTitle && (
                  <h2
                    className={`${styles.title} ${styles.at}`}
                    style={{
                      '--x': spec.title.x,
                      '--y': spec.title.y,
                      '--tw': spec.title.w,
                      textAlign: spec.title.align,
                      color: textColour,
                    }}
                  >
                    {seoTitle}
                  </h2>
                )}

                {copy && (
                  <div
                    className={`${styles.body} ${styles.at}`}
                    style={{ '--x': spec.body.x, '--y': spec.body.y, '--bw': spec.body.w }}
                    dangerouslySetInnerHTML={{ __html: copy }}
                  />
                )}

                {buttons && buttons.length > 0 && (
                  <div
                    className={`${styles.buttons} ${styles.at}`}
                    style={{ '--x': spec.buttons.x, '--y': spec.buttons.y }}
                  >
                    {buttons.map((button, j) => (
                      <CtaLink key={j.toString()} button={button} />
                    ))}
                  </div>
                )}

                {image?.mediaItemUrl && (
                  <img
                    className={`${styles.at} ${styles.wide} ${styles.illustration}`}
                    style={{ '--x': spec.illustration.x, '--y': spec.illustration.y, '--w': spec.illustration.w }}
                    src={image.mediaItemUrl}
                    alt={image.altText || ''}
                  />
                )}
              </div>
            </div>
            {dropColour && <Drop colour={dropColour} />}
          </section>
        )
      })}
    </div>
  )
}

export default HomeContent
