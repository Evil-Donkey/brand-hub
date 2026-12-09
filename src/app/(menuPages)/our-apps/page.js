import fetchAPI from '@/app/lib/api'
import Header from '@/app/components/Header'
import OurAppsContent from '@/app/components/OurAppsContent'

const PAGE_ID = '1622'

export async function generateMetadata() {
  const data = await fetchAPI(`
    query getOurAppsSeo {
      page(id: "${PAGE_ID}", idType: DATABASE_ID) {
        seo {
          title
          metaDesc
          opengraphUrl
          opengraphTitle
          opengraphDescription
          opengraphType
          opengraphSiteName
          opengraphImage {
            mediaItemUrl
            mediaDetails {
              height
              width
            }
          }
        }
      }
    }
  `)

  const seo = data?.page?.seo
  const opengraphType = seo?.opengraphType || 'website'

  return {
    title: seo?.title || 'Our Apps | Brand Hub',
    description: seo?.metaDesc,
    openGraph: {
      title: seo?.opengraphTitle,
      description: seo?.opengraphDescription,
      url: seo?.opengraphUrl,
      siteName: seo?.opengraphSiteName,
      images: seo?.opengraphImage
        ? [
            {
              url: seo?.opengraphImage?.mediaItemUrl,
              width: seo?.opengraphImage?.mediaDetails.width,
              height: seo?.opengraphImage?.mediaDetails.height,
            },
          ]
        : [],
      type: opengraphType,
    },
  }
}

export default async function OurAppsPage() {
  const data = await fetchAPI(`
    query getOurAppsPage {
      page(id: "${PAGE_ID}", idType: DATABASE_ID) {
        ourApps {
          introCopy
          eyebrow
          apps {
            title
            copy
            buttons {
              label
              url
            }
          }
        }
      }
    }
  `)

  const dataOptions = await fetchAPI(`
    query ThemeSettings {
      acfOptionsThemeSettings {
        themeSettings {
          bookDemoUrl
        }
      }
    }
  `)

  const bookDemoUrl = dataOptions?.acfOptionsThemeSettings?.themeSettings?.bookDemoUrl
  const ourApps = data?.page?.ourApps

  return (
    <main>
      <Header
        fullMenu={true}
        backgroundColor="#231F20"
        color="#FFFFFF"
        bookDemoUrl={bookDemoUrl}
      />

      <OurAppsContent
        introCopy={ourApps?.introCopy}
        eyebrow={ourApps?.eyebrow}
        apps={ourApps?.apps}
      />
    </main>
  )
}
