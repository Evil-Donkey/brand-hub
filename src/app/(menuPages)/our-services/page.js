import fetchAPI from '@/app/lib/api'
import Header from '@/app/components/Header'
import OurServicesContent from '@/app/components/OurServicesContent'

const PAGE_ID = '1623'

export async function generateMetadata() {
  const data = await fetchAPI(`
    query getOurServicesSeo {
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
    title: seo?.title || 'Our Services | Brand Hub',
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

export default async function OurServicesPage() {
  const data = await fetchAPI(`
    query getOurServicesPage {
      page(id: "${PAGE_ID}", idType: DATABASE_ID) {
        ourServices {
          heroTitle
          heroCopy
          heroButtonLabel
          sections {
            title
            lead
            copy
            buttonLabel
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
  const ourServices = data?.page?.ourServices

  return (
    <main>
      <Header
        fullMenu={true}
        backgroundColor="#231F20"
        color="#FFFFFF"
        bookDemoUrl={bookDemoUrl}
      />

      <OurServicesContent
        heroTitle={ourServices?.heroTitle}
        heroCopy={ourServices?.heroCopy}
        heroButtonLabel={ourServices?.heroButtonLabel}
        sections={ourServices?.sections}
        bookDemoUrl={bookDemoUrl}
      />
    </main>
  )
}
