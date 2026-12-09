/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        domains: ['account.brand-hub.co', 'brandhub.local', '*.account.brand-hub.co'],
        remotePatterns: [
            {
              protocol: 'https',
              hostname: '**.brand-hub.co',
              port: '',
            },
            {
              protocol: 'http',
              hostname: 'brandhub.local',
              port: '',
            },
        ],
    },
    async redirects() {
        return [
            {
                source: '/our-work',
                destination: '/our-apps',
                permanent: true,
            },
            {
                source: '/pricing',
                destination: '/our-services',
                permanent: true,
            },
            {
                source: '/design-hub',
                destination: '/our-services',
                permanent: true,
            },
            {
                source: '/code-hub',
                destination: '/our-services',
                permanent: true,
            },
            {
                source: '/website-management',
                destination: '/our-services',
                permanent: true,
            },
            {
                source: '/design-agency-alternative',
                destination: '/our-services',
                permanent: true,
            },
            {
                source: '/design-subscription-alternative',
                destination: '/our-services',
                permanent: true,
            },
        ]
    },
}

module.exports = nextConfig
