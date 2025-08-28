
import { GetServerSideProps } from "next"
import { useState, useEffect } from "react"
import Head from "next/head"
import { useRouter } from "next/router"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { PropertyFilters } from "@/components/PropertyFilters"
import { PropertyCard } from "@/components/PropertyCard"
import { FloatingActionButton } from "@/components/FloatingActionButton"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Filter } from "lucide-react"

interface PropertyData {
  id: string
  title: string
  price: string
  location: string
  bedrooms: number
  bathrooms: number
  area: string
  image: string
  type: string
  featured: boolean
  status: string
  sale_status: string
  developer: string
  minPriceValue?: number
  areaValue?: number
}

interface FilterState {
  location: string
  minPrice: string
  maxPrice: string
  propertyType: string
  status: string
  sale_status: string
  area: string
  developer: string
}

interface PropertiesProps {
  initialProperties: PropertyData[]
  totalCount: number
  seoData: {
    title: string
    description: string
    keywords: string
    canonicalUrl: string
    structuredData: any
  }
}

const propertiesPerPage = 12

const Properties = ({ initialProperties, totalCount, seoData }: PropertiesProps) => {
  const router = useRouter()
  const [allProperties, setAllProperties] = useState<PropertyData[]>(initialProperties)
  const [filteredProperties, setFilteredProperties] = useState<PropertyData[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [hasMore, setHasMore] = useState(totalCount > propertiesPerPage)
  const [filters, setFilters] = useState<FilterState>({
    location: "",
    minPrice: "",
    maxPrice: "",
    propertyType: "",
    status: "",
    sale_status: "",
    area: "",
    developer: ""
  })

  // Single property detail fetcher
  async function getPropertyDetail(id: string) {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/property/${id}`)
      if (!res.ok) return null
      const data = await res.json()
      return data
    } catch (error) {
      console.error(`Error fetching property ${id}:`, error)
      return null
    }
  }

  // Helper functions
  const getBathroomsFromUnits = (units: any[]): number => {
    if (!units?.length) return 1
    const bedrooms = units[0]?.unit_bedrooms || 1
    return bedrooms >= 3 ? bedrooms : bedrooms + 1
  }

  const getAreaFromUnits = (units: any[]): string => {
    if (!units?.length) return 'Size varies'
    const firstUnit = units[0]
    if (firstUnit.units_area_from && firstUnit.units_area_to) {
      return `${firstUnit.units_area_from} - ${firstUnit.units_area_to} ${firstUnit.area_unit || 'sqft'}`
    }
    return 'Size varies'
  }

  // Fetch properties with filters and pagination
  const fetchProperties = async (isFiltered = false, page = 1, append = false) => {
    if (!append) setIsLoading(true)
    else setIsLoadingMore(true)

    try {
      let query = new URLSearchParams({
        page: page.toString(),
        limit: propertiesPerPage.toString(),
      })

      // Add filters if this is a filtered request
      if (isFiltered) {
        if (filters.location) query.append("location", filters.location)
        if (filters.minPrice) query.append("minPrice", filters.minPrice)
        if (filters.maxPrice) query.append("maxPrice", filters.maxPrice)
        if (filters.developer) query.append("developer", filters.developer)
        if (filters.status) query.append("status", filters.status)
        if (filters.sale_status) query.append("sale_status", filters.sale_status)
        if (filters.area) query.append("area", filters.area)
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/property?${query.toString()}`
      )

      if (!response.ok) throw new Error("Failed to fetch properties")

      const apiData = await response.json()
      const properties = apiData.properties || []

      // Fetch detailed data for each property
      const detailedProperties = await Promise.all(
        properties.map(async (property: any) => {
          let imageUrl = ""
          try {
            const parsedImage = JSON.parse(property.cover_image_url)
            imageUrl = parsedImage.url || ""
          } catch {
            imageUrl = ""
          }

          // Fetch detailed property data
          const propertyData = await getPropertyDetail(property.id)
          const detail = propertyData?.data?.pageProps?.property

          return {
            id: property.id.toString(),
            title: detail?.name || property.name,
            price: `AED ${
              detail?.min_price?.toLocaleString() ||
              property.min_price?.toLocaleString() ||
              "Price on request"
            }`,
            location: `${detail?.area || property.area || "Dubai"}, UAE`,
            developer: detail?.developer || property.developer || "",
            bedrooms: detail?.unit_blocks?.[0]?.unit_bedrooms || 2,
            bathrooms: getBathroomsFromUnits(detail?.unit_blocks || []) || 2,
            area: getAreaFromUnits(detail?.unit_blocks || []) || "Size varies",
            image: imageUrl,
            type: detail?.status || property.status || "Apartment",
            featured: property.featured || false,
            status: detail?.status || property.status || "",
            sale_status: detail?.sale_status || property.sale_status || "",
            minPriceValue: detail?.min_price || property.min_price || 0,
            areaValue: detail?.unit_blocks?.[0]?.units_area_from || 0
          }
        })
      )

      return { properties: detailedProperties, total: apiData.total || 0 }
    } catch (error) {
      console.error("Error fetching properties:", error)
      return { properties: [], total: 0 }
    } finally {
      if (!append) setIsLoading(false)
      else setIsLoadingMore(false)
    }
  }

  // Handle filter submission
  const handleFilterSubmit = async () => {
    const result = await fetchProperties(true, 1, false)
    setFilteredProperties(result.properties)
    setCurrentPage(1)
    setHasMore(result.properties.length < result.total)
  }

  // Clear filters
  const clearFilters = () => {
    setFilters({
      location: "",
      minPrice: "",
      maxPrice: "",
      propertyType: "",
      status: "",
      sale_status: "",
      area: "",
      developer: ""
    })
    setFilteredProperties([])
    setCurrentPage(1)
    setHasMore(totalCount > propertiesPerPage)
  }

  // Load more properties
  const loadMore = async () => {
    const hasActiveFilters = Object.values(filters).some(value => value !== "")
    const nextPage = currentPage + 1
    
    const result = await fetchProperties(hasActiveFilters, nextPage, true)
    
    if (hasActiveFilters) {
      setFilteredProperties(prev => [...prev, ...result.properties])
    } else {
      setAllProperties(prev => [...prev, ...result.properties])
    }
    
    setCurrentPage(nextPage)
    
    const currentTotal = hasActiveFilters 
      ? filteredProperties.length + result.properties.length
      : allProperties.length + result.properties.length
    
    setHasMore(currentTotal < result.total)
  }

  // Check if any filters are active
  const hasActiveFilters = Object.values(filters).some(value => value !== "")

  // Determine which properties to show
  const propertiesToShow = hasActiveFilters ? filteredProperties : allProperties

  return (
    <>
      <Head>
        <title>{seoData.title}</title>
        <meta name="description" content={seoData.description} />
        <meta name="keywords" content={seoData.keywords} />
        <meta property="og:title" content={seoData.title} />
        <meta property="og:description" content={seoData.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={seoData.canonicalUrl} />
        <meta property="og:site_name" content="Roar Realty Dubai" />
        <meta property="og:locale" content="en_AE" />
        <meta property="og:image" content={`${process.env.NEXT_PUBLIC_SITE_URL}/replit.svg`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seoData.title} />
        <meta name="twitter:description" content={seoData.description} />
        <meta name="twitter:image" content={`${process.env.NEXT_PUBLIC_SITE_URL}/replit.svg`} />
        <link rel="canonical" href={seoData.canonicalUrl} />
        
        {/* Dubai-specific SEO meta tags */}
        <meta name="geo.region" content="AE-DU" />
        <meta name="geo.placename" content="Dubai" />
        <meta name="geo.position" content="25.2048;55.2708" />
        <meta name="ICBM" content="25.2048, 55.2708" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="googlebot" content="index, follow" />
        
        {/* Real estate specific meta tags */}
        <meta name="property:type" content="Real Estate Listings" />
        <meta name="property:location" content="Dubai, United Arab Emirates" />
        <meta name="business:contact_data:locality" content="Dubai" />
        <meta name="business:contact_data:country_name" content="United Arab Emirates" />
        
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(seoData.structuredData)
          }}
        />
      </Head>

      <div className="min-h-screen bg-background">
        <Header />

        {/* Hero Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center mb-6">
                <Button
                  variant="ghost"
                  onClick={() => router.back()}
                  className="mr-4 text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
                <h1 className="text-4xl md:text-6xl font-bold">
                  Dubai <span className="bg-gradient-to-r from-luxury to-luxury-light bg-clip-text text-transparent">Properties</span>
                </h1>
              </div>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                Discover {totalCount}+ luxury properties for sale and rent across Dubai's most prestigious locations
              </p>

              <div className="mb-8">
                <PropertyFilters 
                  onFilterSubmit={handleFilterSubmit}
                  onClearFilters={clearFilters}
                  isLoading={isLoading}
                  filters={filters}
                  setFilters={setFilters}
                />
              </div>

              {hasActiveFilters && (
                <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
                  <Filter className="h-4 w-4" />
                  <span>Showing {filteredProperties.length} filtered results</span>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={clearFilters}
                    className="border-luxury text-luxury hover:bg-luxury hover:text-white"
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Properties Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            {isLoading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-luxury mx-auto mb-4"></div>
                <p className="text-muted-foreground">Loading properties...</p>
              </div>
            ) : propertiesToShow.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                  {propertiesToShow.map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
                </div>

                {/* Load More Button */}
                {hasMore && (
                  <div className="text-center">
                    <Button
                      size="lg"
                      onClick={loadMore}
                      disabled={isLoadingMore}
                      className="bg-gradient-to-r from-luxury to-luxury-light text-white hover:from-luxury-dark hover:to-luxury font-semibold"
                    >
                      {isLoadingMore ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Loading...
                        </>
                      ) : (
                        "Load More Properties"
                      )}
                    </Button>
                  </div>
                )}

                {!hasMore && propertiesToShow.length > propertiesPerPage && (
                  <div className="text-center">
                    <p className="text-muted-foreground">You've viewed all available properties</p>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <div className="max-w-md mx-auto">
                  <h3 className="text-2xl font-bold mb-4">No Properties Found</h3>
                  <p className="text-muted-foreground mb-6">
                    {hasActiveFilters 
                      ? "We couldn't find any properties matching your search criteria. Try adjusting your filters."
                      : "No properties are currently available."
                    }
                  </p>
                  {hasActiveFilters && (
                    <Button 
                      onClick={clearFilters} 
                      className="bg-gradient-to-r from-luxury to-luxury-light text-white hover:from-luxury-dark hover:to-luxury"
                    >
                      Clear Filters
                    </Button>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>

        <Footer />
        <FloatingActionButton />
      </div>
    </>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://roarrealty.ae'
  
  if (!baseUrl) {
    return {
      props: {
        initialProperties: [],
        totalCount: 0,
        seoData: {
          title: "Properties for Sale & Rent in Dubai - Luxury Real Estate | Roar Realty",
          description: "Browse luxury properties for sale and rent in Dubai. Expert real estate services by Roar Realty Dubai.",
          keywords: "Dubai properties, Dubai real estate, apartments for sale Dubai, villas Dubai, luxury properties Dubai",
          canonicalUrl: `${siteUrl}/properties`,
          structuredData: {}
        }
      }
    }
  }

  try {
    // Fetch initial properties
    const propertiesRes = await fetch(`${baseUrl}/property?page=1&limit=${propertiesPerPage}`)
    const propertiesData = await propertiesRes.json()
    
    // Transform properties data
    const initialProperties = (propertiesData.properties || []).map((property: any) => {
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
        price: `AED ${property.min_price?.toLocaleString() || "Price on request"}`,
        location: `${property.area || "Dubai"}, UAE`,
        bedrooms: 2,
        bathrooms: 2,
        area: property.area_unit ? `${property.area_unit}` : "Size varies",
        image: imageUrl,
        type: property.status || "Apartment",
        featured: property.featured || false,
        status: property.status || "",
        sale_status: property.sale_status || "",
        developer: property.developer || ""
      }
    })

    // Generate dynamic SEO data based on properties
    const areas = [...new Set(initialProperties.map(p => p.location.split(',')[0]))].slice(0, 5)
    const priceRange = initialProperties.length > 0 ? 
      `Starting from AED ${Math.min(...initialProperties.map(p => parseInt(p.price.replace(/[^\d]/g, '')) || 0)).toLocaleString()}` : ""
    
    const seoData = {
      title: `${initialProperties.length}+ Dubai Properties for Sale & Rent - ${areas.join(', ')} | Roar Realty`,
      description: `Browse ${initialProperties.length}+ luxury properties for sale and rent in ${areas.join(', ')} Dubai. ${priceRange}. Expert real estate services by Roar Realty Dubai.`,
      keywords: `Dubai properties, ${areas.join(', ')}, Dubai real estate, apartments for sale Dubai, villas Dubai, luxury properties Dubai, Dubai property search, real estate Dubai`,
      canonicalUrl: `${siteUrl}/properties`,
      structuredData: {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": "Dubai Properties for Sale and Rent",
        "description": `Browse luxury properties for sale and rent in ${areas.join(', ')} Dubai.`,
        "numberOfItems": initialProperties.length,
        "itemListElement": initialProperties.slice(0, 8).map((property, index) => ({
          "@type": "RealEstateListing",
          "position": index + 1,
          "name": property.title,
          "description": `${property.bedrooms} bedroom ${property.type.toLowerCase()} in ${property.location}`,
          "price": property.price,
          "priceCurrency": "AED",
          "url": `${siteUrl}/property/${property.id}`,
          "image": property.image || `${siteUrl}/replit.svg`,
          "address": {
            "@type": "PostalAddress",
            "addressLocality": property.location.split(',')[0],
            "addressCountry": "AE"
          }
        }))
      }
    }

    return {
      props: {
        initialProperties,
        totalCount: propertiesData.total || initialProperties.length,
        seoData
      }
    }
  } catch (error) {
    console.error('Error fetching server-side data:', error)
    return {
      props: {
        initialProperties: [],
        totalCount: 0,
        seoData: {
          title: "Properties for Sale & Rent in Dubai - Luxury Real Estate | Roar Realty",
          description: "Browse luxury properties for sale and rent in Dubai. Expert real estate services by Roar Realty Dubai.",
          keywords: "Dubai properties, Dubai real estate, apartments for sale Dubai, villas Dubai, luxury properties Dubai",
          canonicalUrl: `${siteUrl}/properties`,
          structuredData: {
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Dubai Properties for Sale and Rent"
          }
        }
      }
    }
  }
}

export default Properties;
