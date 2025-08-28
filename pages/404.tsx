
import { GetStaticProps } from "next"
import Head from "next/head"
import { useRouter } from "next/router"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Home, Search, Phone, ArrowLeft } from "lucide-react"

interface NotFoundPageProps {
  popularProperties: Array<{
    id: string
    title: string
    location: string
    price: string
    image: string
  }>
  seoData: {
    title: string
    description: string
    canonicalUrl: string
  }
}

const NotFoundPage = ({ popularProperties, seoData }: NotFoundPageProps) => {
  const router = useRouter()

  return (
    <>
      <Head>
        <title>{seoData.title}</title>
        <meta name="description" content={seoData.description} />
        <link rel="canonical" href={seoData.canonicalUrl} />
        <meta name="robots" content="noindex, follow" />
        
        {/* 404-specific meta tags */}
        <meta name="page:status" content="404" />
        <meta name="page:type" content="error" />
        
        {/* Open Graph tags */}
        <meta property="og:title" content={seoData.title} />
        <meta property="og:description" content={seoData.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={seoData.canonicalUrl} />
        <meta property="og:site_name" content="Roar Realty Dubai" />
        
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              "name": "Page Not Found",
              "description": "The requested page could not be found on Roar Realty Dubai website.",
              "url": seoData.canonicalUrl,
              "isPartOf": {
                "@type": "WebSite",
                "name": "Roar Realty Dubai",
                "url": process.env.NEXT_PUBLIC_SITE_URL || 'https://roarrealty.ae'
              },
              "mainEntity": {
                "@type": "RealEstateAgent",
                "name": "Roar Realty Dubai",
                "url": process.env.NEXT_PUBLIC_SITE_URL || 'https://roarrealty.ae'
              }
            })
          }}
        />
      </Head>

      <div className="min-h-screen bg-background">
        <Header />

        {/* 404 Hero Section */}
        <section className="py-20 text-center">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              {/* Error Code */}
              <div className="text-8xl md:text-9xl font-bold text-luxury/20 mb-4">
                404
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Oops! Page Not Found
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                The page you're looking for doesn't exist or has been moved. 
                But don't worry, we have plenty of amazing Dubai properties to explore!
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Button 
                  size="lg" 
                  onClick={() => router.push('/')}
                  className="bg-gradient-to-r from-luxury to-luxury-light text-white hover:from-luxury-dark hover:to-luxury font-semibold"
                >
                  <Home className="h-5 w-5 mr-2" />
                  Go Home
                </Button>
                
                <Button 
                  size="lg" 
                  variant="outline" 
                  onClick={() => router.push('/properties')}
                  className="border-luxury text-luxury hover:bg-luxury hover:text-white"
                >
                  <Search className="h-5 w-5 mr-2" />
                  Browse Properties
                </Button>
                
                <Button 
                  size="lg" 
                  variant="outline" 
                  onClick={() => router.back()}
                >
                  <ArrowLeft className="h-5 w-5 mr-2" />
                  Go Back
                </Button>
              </div>

              {/* Search Suggestions */}
              <div className="text-left max-w-md mx-auto">
                <h3 className="font-semibold mb-4 text-center">Looking for something specific?</h3>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => router.push('/properties?location=Dubai Marina')}
                    className="justify-start text-left"
                  >
                    Dubai Marina Properties
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => router.push('/properties?location=Downtown Dubai')}
                    className="justify-start text-left"
                  >
                    Downtown Dubai
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => router.push('/properties?location=Palm Jumeirah')}
                    className="justify-start text-left"
                  >
                    Palm Jumeirah
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => router.push('/properties?status=Villa')}
                    className="justify-start text-left"
                  >
                    Luxury Villas
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Popular Properties Section */}
        {popularProperties.length > 0 && (
          <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Popular <span className="bg-gradient-to-r from-luxury to-luxury-light bg-clip-text text-transparent">Properties</span>
                </h2>
                <p className="text-xl text-muted-foreground">
                  Check out these featured properties instead
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {popularProperties.slice(0, 3).map((property) => (
                  <Card 
                    key={property.id}
                    className="hover:shadow-lg transition-shadow cursor-pointer"
                    onClick={() => router.push(`/property/${property.id}`)}
                  >
                    <div className="aspect-video bg-muted rounded-t-lg overflow-hidden">
                      {property.image && (
                        <img
                          src={property.image}
                          alt={property.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      )}
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold mb-2 line-clamp-2">{property.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{property.location}</p>
                      <p className="font-bold text-luxury">{property.price}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="text-center mt-8">
                <Button 
                  size="lg"
                  onClick={() => router.push('/properties')}
                  className="bg-gradient-to-r from-luxury to-luxury-light text-white hover:from-luxury-dark hover:to-luxury"
                >
                  View All Properties
                </Button>
              </div>
            </div>
          </section>
        )}

        {/* Contact Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <Card className="max-w-md mx-auto">
              <CardContent className="p-8">
                <Phone className="h-12 w-12 mx-auto mb-4 text-luxury" />
                <h3 className="text-2xl font-bold mb-4">Need Help?</h3>
                <p className="text-muted-foreground mb-6">
                  Our team is here to help you find exactly what you're looking for.
                </p>
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-luxury to-luxury-light text-white hover:from-luxury-dark hover:to-luxury"
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Contact Us
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export const getStaticProps: GetStaticProps = async () => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://roarrealty.ae'

  let popularProperties: any[] = []

  if (baseUrl) {
    try {
      // Fetch some popular properties to show on 404 page
      const propertiesRes = await fetch(`${baseUrl}/property?page=1&limit=6`)
      const propertiesData = await propertiesRes.json()
      
      popularProperties = (propertiesData.properties || []).map((property: any) => {
        let imageUrl = ""
        try {
          const parsedImage = JSON.parse(property.cover_image_url)
          imageUrl = parsedImage.url || ""
        } catch {
          imageUrl = ""
        }

        return {
          id: property.id.toString(),
          title: property.name,
          location: `${property.area || "Dubai"}, UAE`,
          price: `AED ${property.min_price?.toLocaleString() || "Price on request"}`,
          image: imageUrl
        }
      })
    } catch (error) {
      console.error('Error fetching popular properties for 404 page:', error)
    }
  }

  const seoData = {
    title: "404 - Page Not Found | Roar Realty Dubai",
    description: "The page you're looking for doesn't exist. Explore luxury Dubai properties for sale and rent with Roar Realty Dubai instead.",
    canonicalUrl: `${siteUrl}/404`
  }

  return {
    props: {
      popularProperties,
      seoData
    },
    revalidate: 3600 // Revalidate every hour
  }
}

export default NotFoundPage;
