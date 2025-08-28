
import { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://roarrealty.ae'
  const apiUrl = process.env.NEXT_PUBLIC_API_URL
  
  if (!apiUrl) {
    res.status(500).send('API URL not configured')
    return
  }
  
  try {
    // Fetch properties for dynamic URLs
    const propertiesRes = await fetch(`${apiUrl}/property?page=1&limit=2000`)
    const propertiesData = await propertiesRes.json()
    const properties = propertiesData.properties || []
    
    // Fetch page data for additional URLs
    const pageRes = await fetch(`${apiUrl}/page`)
    const pageData = await pageRes.json()
    
    // Current date for lastmod
    const now = new Date().toISOString()
    
    // Generate comprehensive sitemap XML for Dubai real estate
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" 
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9" 
        xmlns:xhtml="http://www.w3.org/1999/xhtml" 
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" 
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
  
  <!-- Homepage - Most Important -->
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${now}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  
  <!-- Properties Listing Page -->
  <url>
    <loc>${baseUrl}/properties</loc>
    <lastmod>${now}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  
  <!-- Individual Property Pages -->
  ${properties.map((property: any) => {
    const propertyLastMod = property.updated_at ? new Date(property.updated_at).toISOString() : now
    const propertyArea = property.area || 'Dubai'
    
    return `  <url>
    <loc>${baseUrl}/property/${property.id}</loc>
    <lastmod>${propertyLastMod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
    <image:image>
      <image:loc>${property.cover_image_url ? JSON.parse(property.cover_image_url).url : `${baseUrl}/replit.svg`}</image:loc>
      <image:caption>${property.name} - Luxury Property in ${propertyArea}, Dubai</image:caption>
      <image:title>${property.name}</image:title>
    </image:image>
  </url>`
  }).join('\n')}
  
  <!-- Static Pages -->
  <url>
    <loc>${baseUrl}/admin</loc>
    <lastmod>${now}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.3</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/privacy</loc>
    <lastmod>${now}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/terms</loc>
    <lastmod>${now}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
  
  <!-- Dubai Area-specific pages (for better local SEO) -->
  <url>
    <loc>${baseUrl}/properties?location=Downtown%20Dubai</loc>
    <lastmod>${now}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/properties?location=Dubai%20Marina</loc>
    <lastmod>${now}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/properties?location=Palm%20Jumeirah</loc>
    <lastmod>${now}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  
</urlset>`

    res.setHeader('Content-Type', 'text/xml')
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400')
    res.status(200).send(sitemap)
  } catch (error) {
    console.error('Error generating sitemap:', error)
    res.status(500).send('Error generating sitemap')
  }
}
