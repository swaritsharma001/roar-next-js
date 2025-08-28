
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { LazyImage } from "@/components/LazyImage"
import { MapPin, Bed, Bath, Square, Heart } from "lucide-react"
import { useRouter } from "next/router"

interface PropertyCardProps {
  property: {
    id: string
    title: string
    price: string
    location: string
    bedrooms: number
    bathrooms: number
    area: string
    image: string
    type: string
    featured?: boolean
    status?: string
    sale_status?: string
    developer?: string
  }
}

export function PropertyCard({ property }: PropertyCardProps) {
  const router = useRouter()

  const handleViewDetails = () => {
    router.push(`/property/${property.id}`)
  }

  return (
    <Card className="overflow-hidden hover-scale transition-all duration-300 hover:shadow-2xl group border-border/50">
      <div className="relative overflow-hidden">
        <LazyImage
          src={property.image}
          alt={property.title}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          {property.featured && (
            <Badge className="bg-luxury text-white">Featured</Badge>
          )}
          {property.status && (
            <Badge variant="secondary">{property.status}</Badge>
          )}
        </div>
        <Button
          size="sm"
          variant="ghost"
          className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white"
        >
          <Heart className="h-4 w-4" />
        </Button>
      </div>

      <CardContent className="p-6">
        <div className="space-y-4">
          <div>
            <h3 className="text-xl font-bold mb-2 group-hover:text-luxury transition-colors">
              {property.title}
            </h3>
            <div className="flex items-center text-muted-foreground mb-2">
              <MapPin className="h-4 w-4 mr-1" />
              <span className="text-sm">{property.location}</span>
            </div>
            {property.developer && (
              <p className="text-sm text-muted-foreground">
                By {property.developer}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <Bed className="h-4 w-4 mr-1" />
                <span>{property.bedrooms}</span>
              </div>
              <div className="flex items-center">
                <Bath className="h-4 w-4 mr-1" />
                <span>{property.bathrooms}</span>
              </div>
              <div className="flex items-center">
                <Square className="h-4 w-4 mr-1" />
                <span>{property.area}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t">
            <div className="text-2xl font-bold text-luxury">
              {property.price}
            </div>
            <Button 
              onClick={handleViewDetails}
              className="bg-gradient-to-r from-luxury to-luxury-light text-white hover:from-luxury-dark hover:to-luxury"
            >
              View Details
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
