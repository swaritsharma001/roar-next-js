
import { GetServerSideProps } from "next"
import { useState, useEffect } from "react"
import Head from "next/head"
import { useRouter } from "next/router"
import Image from "next/image"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { FloatingActionButton } from "@/components/FloatingActionButton"
import { ImageGallery } from "@/components/ImageGallery"
import { DubaiMap } from "@/components/DubaiMap"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  ArrowLeft, 
  MapPin, 
  Bed, 
  Bath, 
  Square, 
  Car, 
  Calendar,
  Building,
  Phone,
  Mail,
  Share2,
  Heart,
  Download,
  Eye
} from "lucide-react"
import { toast } from "@/components/ui/use-toast"

interface PropertyDetails {
  id: string
  name: string
  description: string
  price: number
  min_price: number
  max_price: number
  area: string
  country: string
  developer: string
  status: string
  sale_status: string
  cover_image_url: string
  gallery_images: string[]
  unit_blocks: Array<{
    id: string
    unit_bedrooms: number
    unit_bathrooms: number
    units_area_from: number
    units_area_to: number
    area_unit: string
    unit_price_from: number
    unit_price_to: number
  }>
  amenities: string[]
  location_latitude?: number
  location_longitude?: number
  created_at: string
  updated_at: string
}

interface PropertyDetailsPageProps {
  property: PropertyDetails | null
  relatedProperties: any[]
  seoData: {
    title: string
    description: string
    keywords: string
    canonicalUrl: string
    structuredData: any
  }
}

const PropertyDetailsPage = ({ property, relatedProperties, seoData }: PropertyDetailsPageProps) => {
  const router = useRouter()
  const [isLiked, setIsLiked] = useState(false)
  const [viewCount, setViewCount] = useState(0)

  useEffect(() => {
    // Track property view
    if (property) {
      setViewCount(prev => prev + 1)
    }
  }, [property])

  if (!property) {
    return (
      <>
        <Head>
          <title>Property Not Found - Roar Realty Dubai</title>
          <meta name="robots" content="noindex" />
        </Head>
        <div className="min-h-screen bg-background">
          <Header />
          <div className="container mx-auto px-4 py-20 text-center">
            <h1 className="text-4xl font-bold mb-4">Property Not Found</h1>
            <p className="text-muted-foreground mb-8">The property you're looking for doesn't exist or has been removed.</p>
            <Button onClick={() => router.push("/properties")} className="bg-gradient-to-r from-luxury to-luxury-light text-white">
              Browse Properties
            </Button>
          </div>
          <Footer />
        </div>
      </>
    )
  }

  // Parse cover image
  let coverImage = ""
  try {
    const parsedCover = JSON.parse(property.cover_image_url)
    coverImage = parsedCover.url || ""
  } catch {
    coverImage = ""
  }

  // Parse gallery images
  let galleryImages: string[] = []
  try {
    galleryImages = property.gallery_images?.map((img: any) => {
      if (typeof img === 'string') {
        const parsed = JSON.parse(img)
        return parsed.url || ""
      }
      return img.url || ""
    }).filter(Boolean) || []
  } catch {
    galleryImages = []
  }

  // All images for gallery
  const allImages = [coverImage, ...galleryImages].filter(Boolean)

  // Get property details
  const firstUnit = property.unit_blocks?.[0]
  const bedrooms = firstUnit?.unit_bedrooms || 1
  const bathrooms = firstUnit?.unit_bathrooms || 1
  const areaFrom = firstUnit?.units_area_from
  const areaTo = firstUnit?.units_area_to
  const areaUnit = firstUnit?.area_unit || 'sqft'
  const priceFrom = firstUnit?.unit_price_from || property.min_price
  const priceTo = firstUnit?.unit_price_to || property.max_price

  const areaText = areaFrom && areaTo ? `${areaFrom} - ${areaTo} ${areaUnit}` : `${areaFrom || 'N/A'} ${areaUnit}`
  const priceText = priceFrom && priceTo ? 
    `AED ${priceFrom.toLocaleString()} - ${priceTo.toLocaleString()}` : 
    `AED ${(priceFrom || property.min_price || 0).toLocaleString()}`

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: property.name,
          text: property.description,
          url: window.location.href,
        })
      } catch (err) {
        console.error('Error sharing:', err)
      }
    } else {
      navigator.clipboard.writeText(window.location.href)
      toast({
        title: "Link Copied",
        description: "Property link copied to clipboard",
      })
    }
  }

  const handleLike = () => {
    setIsLiked(!isLiked)
    toast({
      title: isLiked ? "Removed from favorites" : "Added to favorites",
      description: isLiked ? "Property removed from your favorites" : "Property added to your favorites",
    })
  }

  return (
    <>
      <Head>
        <title>{seoData.title}</title>
        <meta name="description" content={seoData.description} />
        <meta name="keywords" content={seoData.keywords} />
        <meta property="og:title" content={seoData.title} />
        <meta property="og:description" content={seoData.description} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={seoData.canonicalUrl} />
        <meta property="og:site_name" content="Roar Realty Dubai" />
        <meta property="og:locale" content="en_AE" />
        <meta property="og:image" content={coverImage || `${process.env.NEXT_PUBLIC_SITE_URL}/replit.svg`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seoData.title} />
        <meta name="twitter:description" content={seoData.description} />
        <meta name="twitter:image" content={coverImage || `${process.env.NEXT_PUBLIC_SITE_URL}/replit.svg`} />
        <link rel="canonical" href={seoData.canonicalUrl} />
        
        {/* Dubai-specific SEO meta tags */}
        <meta name="geo.region" content="AE-DU" />
        <meta name="geo.placename" content={`${property.area}, Dubai`} />
        {property.location_latitude && property.location_longitude && (
          <>
            <meta name="geo.position" content={`${property.location_latitude};${property.location_longitude}`} />
            <meta name="ICBM" content={`${property.location_latitude}, ${property.location_longitude}`} />
          </>
        )}
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="googlebot" content="index, follow" />
        
        {/* Real estate specific meta tags */}
        <meta name="property:type" content="Real Estate Property" />
        <meta name="property:location" content={`${property.area}, Dubai, United Arab Emirates`} />
        <meta name="property:price:amount" content={priceFrom?.toString() || property.min_price?.toString()} />
        <meta name="property:price:currency" content="AED" />
        
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(seoData.structuredData)
          }}
        />
      </Head>

      <div className="min-h-screen bg-background">
        <Header />

        {/* Back Button */}
        <div className="container mx-auto px-4 py-4">
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Properties
          </Button>
        </div>

        {/* Property Images */}
        <section className="container mx-auto px-4 mb-8">
          {allImages.length > 0 ? (
            <ImageGallery images={allImages} />
          ) : (
            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
              <p className="text-muted-foreground">No images available</p>
            </div>
          )}
        </section>

        {/* Property Details */}
        <section className="container mx-auto px-4 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Header */}
              <div className="mb-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <Badge variant="secondary" className="mb-2">
                      {property.status} • {property.sale_status}
                    </Badge>
                    <h1 className="text-4xl md:text-5xl font-bold mb-2">{property.name}</h1>
                    <div className="flex items-center text-muted-foreground mb-4">
                      <MapPin className="h-4 w-4 mr-2" />
                      <span>{property.area}, {property.country || 'UAE'}</span>
                      <Eye className="h-4 w-4 ml-4 mr-1" />
                      <span>{viewCount} views</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleLike}
                      className={isLiked ? "bg-red-50 border-red-200 text-red-600" : ""}
                    >
                      <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
                    </Button>
                    <Button variant="outline" size="sm" onClick={handleShare}>
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="text-3xl md:text-4xl font-bold text-luxury mb-6">
                  {priceText}
                </div>

                {/* Property Features */}
                <div className="grid grid-cols-4 gap-4 mb-8">
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <Bed className="h-6 w-6 mx-auto mb-2 text-luxury" />
                    <div className="font-semibold">{bedrooms}</div>
                    <div className="text-sm text-muted-foreground">Bedrooms</div>
                  </div>
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <Bath className="h-6 w-6 mx-auto mb-2 text-luxury" />
                    <div className="font-semibold">{bathrooms}</div>
                    <div className="text-sm text-muted-foreground">Bathrooms</div>
                  </div>
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <Square className="h-6 w-6 mx-auto mb-2 text-luxury" />
                    <div className="font-semibold">{areaFrom || 'N/A'}</div>
                    <div className="text-sm text-muted-foreground">{areaUnit}</div>
                  </div>
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <Building className="h-6 w-6 mx-auto mb-2 text-luxury" />
                    <div className="font-semibold text-sm">{property.developer || 'N/A'}</div>
                    <div className="text-sm text-muted-foreground">Developer</div>
                  </div>
                </div>
              </div>

              {/* Property Tabs */}
              <Tabs defaultValue="description" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="description">Description</TabsTrigger>
                  <TabsTrigger value="details">Details</TabsTrigger>
                  <TabsTrigger value="amenities">Amenities</TabsTrigger>
                  <TabsTrigger value="location">Location</TabsTrigger>
                </TabsList>

                <TabsContent value="description" className="mt-8">
                  <Card>
                    <CardHeader>
                      <CardTitle>Property Description</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed">
                        {property.description || "No description available for this property."}
                      </p>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="details" className="mt-8">
                  <Card>
                    <CardHeader>
                      <CardTitle>Property Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="font-medium mb-1">Property Type</div>
                          <div className="text-muted-foreground">{property.status}</div>
                        </div>
                        <div>
                          <div className="font-medium mb-1">Sale Status</div>
                          <div className="text-muted-foreground">{property.sale_status}</div>
                        </div>
                        <div>
                          <div className="font-medium mb-1">Developer</div>
                          <div className="text-muted-foreground">{property.developer || 'N/A'}</div>
                        </div>
                        <div>
                          <div className="font-medium mb-1">Location</div>
                          <div className="text-muted-foreground">{property.area}, {property.country || 'UAE'}</div>
                        </div>
                      </div>

                      <Separator />

                      {property.unit_blocks && property.unit_blocks.length > 0 && (
                        <div>
                          <div className="font-medium mb-4">Unit Configurations</div>
                          <div className="space-y-4">
                            {property.unit_blocks.map((unit, index) => (
                              <div key={unit.id || index} className="p-4 bg-muted/50 rounded-lg">
                                <div className="grid grid-cols-3 gap-4 text-sm">
                                  <div>
                                    <span className="font-medium">Bedrooms:</span> {unit.unit_bedrooms}
                                  </div>
                                  <div>
                                    <span className="font-medium">Bathrooms:</span> {unit.unit_bathrooms}
                                  </div>
                                  <div>
                                    <span className="font-medium">Area:</span> {unit.units_area_from}-{unit.units_area_to} {unit.area_unit}
                                  </div>
                                  <div className="col-span-3">
                                    <span className="font-medium">Price:</span> AED {unit.unit_price_from?.toLocaleString()} - {unit.unit_price_to?.toLocaleString()}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="amenities" className="mt-8">
                  <Card>
                    <CardHeader>
                      <CardTitle>Amenities & Features</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {property.amenities && property.amenities.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {property.amenities.map((amenity, index) => (
                            <div key={index} className="flex items-center space-x-2">
                              <div className="h-2 w-2 bg-luxury rounded-full"></div>
                              <span>{amenity}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-muted-foreground">No amenities information available.</p>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="location" className="mt-8">
                  <Card>
                    <CardHeader>
                      <CardTitle>Location & Map</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="mb-4">
                        <p className="text-muted-foreground">
                          Located in {property.area}, {property.country || 'UAE'}
                        </p>
                      </div>
                      <DubaiMap 
                        latitude={property.location_latitude} 
                        longitude={property.location_longitude}
                        propertyName={property.name}
                      />
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Contact Card */}
              <Card className="mb-8 sticky top-4">
                <CardHeader>
                  <CardTitle>Contact Agent</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full bg-gradient-to-r from-luxury to-luxury-light text-white hover:from-luxury-dark hover:to-luxury">
                    <Phone className="h-4 w-4 mr-2" />
                    Call Now
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Mail className="h-4 w-4 mr-2" />
                    Send Email
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Download Brochure
                  </Button>
                  
                  <Separator />
                  
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex justify-between">
                      <span>Property ID:</span>
                      <span>#{property.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Listed:</span>
                      <span>{new Date(property.created_at).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Updated:</span>
                      <span>{new Date(property.updated_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Related Properties */}
              {relatedProperties.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Similar Properties</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {relatedProperties.slice(0, 3).map((relatedProperty) => (
                      <div 
                        key={relatedProperty.id} 
                        className="cursor-pointer border rounded-lg p-3 hover:shadow-md transition-shadow"
                        onClick={() => router.push(`/property/${relatedProperty.id}`)}
                      >
                        <div className="aspect-video bg-muted rounded mb-2 overflow-hidden">
                          {relatedProperty.image && (
                            <Image
                              src={relatedProperty.image}
                              alt={relatedProperty.title}
                              width={300}
                              height={200}
                              className="w-full h-full object-cover"
                            />
                          )}
                        </div>
                        <h4 className="font-medium mb-1 line-clamp-2">{relatedProperty.title}</h4>
                        <p className="text-sm text-muted-foreground mb-1">{relatedProperty.location}</p>
                        <p className="font-semibold text-luxury">{relatedProperty.price}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </section>

        <Footer />
        <FloatingActionButton />
      </div>
    </>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id } = context.params!
  const baseUrl = process.env.NEXT_PUBLIC_API_URL
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://roarrealty.ae'

  if (!baseUrl || !id) {
    return {
      notFound: true
    }
  }

  try {
    // Fetch property details
    const propertyRes = await fetch(`${baseUrl}/property/${id}`)
    
    if (!propertyRes.ok) {
      return {
        notFound: true
      }
    }

    const propertyData = await propertyRes.json()
    const property = propertyData.data?.pageProps?.property || propertyData

    if (!property) {
      return {
        notFound: true
      }
    }

    // Fetch related properties
    let relatedProperties = []
    try {
      const relatedRes = await fetch(`${baseUrl}/property?page=1&limit=6&area=${property.area}`)
      const relatedData = await relatedRes.json()
      relatedProperties = (relatedData.properties || [])
        .filter((p: any) => p.id.toString() !== id)
        .slice(0, 5)
        .map((p: any) => {
          let imageUrl = ""
          try {
            const parsedImage = JSON.parse(p.cover_image_url)
            imageUrl = parsedImage.url || ""
          } catch {
            imageUrl = ""
          }

          return {
            id: p.id.toString(),
            title: p.name,
            price: `AED ${p.min_price?.toLocaleString() || "Price on request"}`,
            location: `${p.area}, ${p.country || 'UAE'}`,
            image: imageUrl
          }
        })
    } catch (error) {
      console.error('Error fetching related properties:', error)
    }

    // Generate rich SEO data
    const firstUnit = property.unit_blocks?.[0]
    const bedrooms = firstUnit?.unit_bedrooms || 1
    const bathrooms = firstUnit?.unit_bathrooms || 1
    const priceFrom = firstUnit?.unit_price_from || property.min_price || 0

    let coverImage = ""
    try {
      const parsedCover = JSON.parse(property.cover_image_url)
      coverImage = parsedCover.url || ""
    } catch {
      coverImage = ""
    }

    const seoData = {
      title: `${property.name} - ${bedrooms} Bed ${property.status} in ${property.area} Dubai | Roar Realty`,
      description: `${bedrooms} bedroom ${property.status.toLowerCase()} for ${property.sale_status.toLowerCase()} in ${property.area}, Dubai. Starting from AED ${priceFrom.toLocaleString()}. ${property.description ? property.description.substring(0, 100) + '...' : 'Contact Roar Realty Dubai for more details.'}`,
      keywords: `${property.name}, ${property.area} Dubai, ${bedrooms} bedroom ${property.status}, Dubai property ${property.sale_status}, ${property.developer || ''}, luxury Dubai real estate, ${property.area} properties`,
      canonicalUrl: `${siteUrl}/property/${id}`,
      structuredData: {
        "@context": "https://schema.org",
        "@type": "RealEstateListing",
        "name": property.name,
        "description": property.description || `${bedrooms} bedroom ${property.status.toLowerCase()} in ${property.area}, Dubai`,
        "url": `${siteUrl}/property/${id}`,
        "image": coverImage || `${siteUrl}/replit.svg`,
        "price": {
          "@type": "PriceSpecification",
          "price": priceFrom,
          "priceCurrency": "AED"
        },
        "address": {
          "@type": "PostalAddress",
          "addressLocality": property.area,
          "addressRegion": "Dubai",
          "addressCountry": "AE"
        },
        "floorSize": {
          "@type": "QuantitativeValue",
          "value": firstUnit?.units_area_from || 0,
          "unitText": firstUnit?.area_unit || "sqft"
        },
        "numberOfRooms": bedrooms,
        "numberOfBathroomsTotal": bathrooms,
        "datePosted": property.created_at,
        "dateModified": property.updated_at,
        "offers": {
          "@type": "Offer",
          "price": priceFrom,
          "priceCurrency": "AED",
          "availability": "https://schema.org/InStock",
          "seller": {
            "@type": "RealEstateAgent",
            "name": "Roar Realty Dubai",
            "url": siteUrl
          }
        }
      }
    }

    return {
      props: {
        property,
        relatedProperties,
        seoData
      }
    }
  } catch (error) {
    console.error('Error fetching property details:', error)
    return {
      notFound: true
    }
  }
}

export default PropertyDetailsPage;
