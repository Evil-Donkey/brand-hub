// Fetch API
export default async function fetchAPI(query, { variables } = {}) {
    const API_URL = process.env.WORDPRESS_GRAPHQL_ENDPOINT
    
    if (!API_URL) {
        throw new Error('WORDPRESS_GRAPHQL_ENDPOINT environment variable is not set')
    }
    
    const headers = { 'Content-Type': 'application/json' }

    if (process.env.WORDPRESS_AUTH_REFRESH_TOKEN) {
        headers[
            'Authorization'
        ] = `Bearer ${process.env.WORDPRESS_AUTH_REFRESH_TOKEN}`
    }

    const res = await fetch(API_URL, {
        headers,
        method: 'POST',
        body: JSON.stringify({
            query,
            variables,
        }),
        next: { revalidate: 10 }
    })

    const text = await res.text()
    let json
    try {
        json = JSON.parse(text)
    } catch {
        throw new Error(
            `WordPress GraphQL did not return JSON (HTTP ${res.status}) from ${API_URL}. ` +
            `Check the URL ends in /graphql and the host isn't blocking requests. ` +
            `Response started with: ${text.slice(0, 120).replace(/\s+/g, ' ')}`
        )
    }

    // const json = await JSON.parse(res)
    if (json.errors) {
        console.error(json.errors)
        throw new Error('Failed to fetch API')
    }
    return json.data
}