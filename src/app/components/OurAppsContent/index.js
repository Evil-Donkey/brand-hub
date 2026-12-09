import styles from './OurAppsContent.module.scss'

// Layout values come straight from the Figma frame "Our apps" (1440px canvas).
// x / y / w are design pixels; the stylesheet scales them with the viewport.
const COLUMNS = [
  { panelX: 112, textX: 112.447, buttonX: 111.456 },
  { panelX: 541.5, textX: 541.947, buttonX: 540.956 },
  { panelX: 971, textX: 971.447, buttonX: 970.456 },
]

// Logo lockups are fixed artwork exported from Figma, keyed by app title.
const APP_LOGOS = {
  'ticket merge': [
    { src: '/images/apps/logo-ticket-merge.svg', x: 184.029, y: 772.478, w: 207, h: 105 },
  ],
  kbroom: [
    { src: '/images/apps/logo-kbroom.svg', x: 606.727, y: 785.321, w: 226, h: 70 },
  ],
  'quibble it': [
    { src: '/images/apps/logo-quibble-icon.svg', x: 1105.77, y: 755.701, w: 70, h: 70 },
    { src: '/images/apps/logo-quibble-text.svg', x: 1049.2, y: 843.668, w: 175, h: 44 },
  ],
}

const BUTTON_ICONS = [
  { match: 'zoho', src: '/images/apps/icon-zoho.svg', w: 24, h: 24 },
  { match: 'intercom', src: '/images/apps/icon-intercom.svg', w: 20, h: 20 },
  { match: 'app store', src: '/images/apps/icon-apple.svg', w: 20, h: 25 },
]

const DEFAULT_TITLE = 'Fresh from the Brand Hub kitchen'
const DEFAULT_EYEBROW = 'Homegrown ideas. Intelligent technology.'

const OurAppsContent = ({ introCopy, eyebrow, apps }) => {
  const visibleApps = (apps || []).slice(0, COLUMNS.length)

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <div className={styles.canvas} style={{ '--h': 1500 }}>
          {/* Hero */}
          <img className={`${styles.deco} ${styles.at} ${styles.wide}`} style={{ '--x': 96, '--y': 94, '--w': 890 }} src="/images/apps/hero-grid.svg" alt="" aria-hidden="true" />
          <img className={`${styles.deco} ${styles.at} ${styles.wide}`} style={{ '--x': 150.214, '--y': 219.911, '--w': 35 }} src="/images/apps/hero-scribble-1.svg" alt="" aria-hidden="true" />
          <img className={`${styles.deco} ${styles.at} ${styles.wide}`} style={{ '--x': 583.952, '--y': 200.737, '--w': 153 }} src="/images/apps/hero-scribble-2.svg" alt="" aria-hidden="true" />

          <h1 className={`${styles.title} ${styles.at} ${styles.wide}`} style={{ '--x': 118.47, '--y': 237.61, '--w': 624 }}>
            {DEFAULT_TITLE}
          </h1>
          <p className={`${styles.eyebrow} ${styles.at} ${styles.wide}`} style={{ '--x': 161.68, '--y': 424.2, '--w': 527 }}>
            {eyebrow || DEFAULT_EYEBROW}
          </p>
          {introCopy && (
            <p className={`${styles.intro} ${styles.at} ${styles.wide}`} style={{ '--x': 863.65, '--y': 259.05, '--w': 362.37 }}>
              {introCopy}
            </p>
          )}

          {/* Apps */}
          {visibleApps.map((app, index) => {
            const column = COLUMNS[index]
            const logos = APP_LOGOS[(app.title || '').toLowerCase()] || []

            return (
              <article key={`${app.title}-${index}`} className={styles.card}>
                <div className={styles.logos}>
                  <div className={`${styles.panel} ${styles.at} ${styles.wide}`} style={{ '--x': column.panelX, '--y': 694, '--w': 352, '--ph': 263.63 }} />
                  {logos.map((logo) => (
                    <img
                      key={logo.src}
                      className={`${styles.logo} ${styles.at} ${styles.wide}`}
                      style={{ '--x': logo.x, '--y': logo.y, '--w': logo.w }}
                      src={logo.src}
                      width={logo.w}
                      height={logo.h}
                      alt={logo.src.includes('icon') ? '' : `${app.title} logo`}
                    />
                  ))}
                </div>

                {app.title && (
                  <h2 className={`${styles.appTitle} ${styles.at} ${styles.wide}`} style={{ '--x': column.textX, '--y': 984.35, '--w': 330.8 }}>
                    {app.title}
                  </h2>
                )}
                {app.copy && (
                  <p className={`${styles.appCopy} ${styles.at} ${styles.wide}`} style={{ '--x': column.textX, '--y': 1036.54, '--w': 356.55 }}>
                    {app.copy}
                  </p>
                )}

                {app.buttons?.length > 0 && (
                  <div className={styles.buttons}>
                    {app.buttons.map((button, buttonIndex) => {
                      const label = button.label || 'Find out more'
                      const icon = BUTTON_ICONS.find((item) => label.toLowerCase().includes(item.match))

                      return (
                        <a
                          key={`${label}-${buttonIndex}`}
                          href={button.url || '#'}
                          className={`${styles.button} ${styles.at}`}
                          style={{ '--x': column.buttonX, '--y': 1326.16 + buttonIndex * 50 }}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>{label}</span>
                          {icon && <img src={icon.src} width={icon.w} height={icon.h} style={{ '--iw': icon.w, '--ih': icon.h }} alt="" aria-hidden="true" />}
                        </a>
                      )
                    })}
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default OurAppsContent
