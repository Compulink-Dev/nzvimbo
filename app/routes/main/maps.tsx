import { useState } from "react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Card, CardContent } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "~/components/ui/sheet";
import {
  Search,
  Filter,
  MapPin,
  Star,
  Clock,
  Navigation,
  List,
  X,
  ChevronLeft,
} from "lucide-react";

function Maps() {
  const [isListOpen, setIsListOpen] = useState(false);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    type: "all",
    priceRange: "all",
    rating: "all",
  });

  // Mock data for places
  const places = [
    {
      id: 1,
      name: "The Urban Grill House",
      type: "Grill & Pub",
      rating: 4.8,
      price: "$40",
      distance: "0.8km",
      coordinates: { lat: -17.824858, lng: 31.053028 },
      openUntil: "23:00",
      image: "/api/placeholder/300/200",
    },
    {
      id: 2,
      name: "Skyline Rooftop Bar",
      type: "Rooftop Lounge",
      rating: 4.6,
      price: "$55",
      distance: "1.2km",
      coordinates: { lat: -17.826, lng: 31.055 },
      openUntil: "01:00",
      image: "/api/placeholder/300/200",
    },
    {
      id: 3,
      name: "Brew Masters",
      type: "Craft Beer Pub",
      rating: 4.9,
      price: "$35",
      distance: "0.5km",
      coordinates: { lat: -17.823, lng: 31.052 },
      openUntil: "00:00",
      image: "/api/placeholder/300/200",
    },
    {
      id: 4,
      name: "Jazz & Wine Lounge",
      type: "Lounge",
      rating: 4.7,
      price: "$60",
      distance: "1.5km",
      coordinates: { lat: -17.828, lng: 31.057 },
      openUntil: "02:00",
      image: "/api/placeholder/300/200",
    },
  ];

  const filteredPlaces = places.filter(
    (place) =>
      place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      place.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1 max-w-2xl">
              {/* Search Bar */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search places, pubs, bars..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4"
                />
              </div>

              {/* Filter Button - Mobile */}
              <Button
                variant="outline"
                size="icon"
                className="lg:hidden"
                onClick={() => setIsListOpen(true)}
              >
                <Filter className="w-4 h-4" />
              </Button>

              {/* List View Toggle - Mobile */}
              <Button
                variant="outline"
                size="icon"
                className="lg:hidden"
                onClick={() => setIsListOpen(true)}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>

            {/* Desktop Filters */}
            <div className="hidden lg:flex items-center gap-3 ml-4">
              <Select
                value={filters.type}
                onValueChange={(value) =>
                  setFilters((prev) => ({ ...prev, type: value }))
                }
              >
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="restaurant">Restaurant</SelectItem>
                  <SelectItem value="pub">Pub</SelectItem>
                  <SelectItem value="bar">Bar</SelectItem>
                  <SelectItem value="lounge">Lounge</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={filters.priceRange}
                onValueChange={(value) =>
                  setFilters((prev) => ({ ...prev, priceRange: value }))
                }
              >
                <SelectTrigger className="w-36">
                  <SelectValue placeholder="Price" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any Price</SelectItem>
                  <SelectItem value="low">$ - Budget</SelectItem>
                  <SelectItem value="medium">$$ - Moderate</SelectItem>
                  <SelectItem value="high">$$$ - Premium</SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                onClick={() => setIsListOpen(true)}
                className="hidden xl:flex"
              >
                <List className="w-4 h-4 mr-2" />
                List View
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex relative">
        {/* Map Container */}
        <div className="flex-1 relative">
          {/* Mock Map - Replace with actual map implementation */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Interactive Map</h3>
              <p className="text-sm max-w-sm">
                This would display an interactive map with markers for nearby
                places. Integration with Google Maps or Mapbox would go here.
              </p>

              {/* Mock Map Markers */}
              <div className="absolute top-1/4 left-1/4">
                <div className="relative">
                  <div className="w-6 h-6 bg-red-500 rounded-full border-2 border-white shadow-lg cursor-pointer hover:scale-110 transition-transform" />
                  <div className="absolute -top-8 -left-4 bg-white px-2 py-1 rounded text-xs font-medium shadow-lg whitespace-nowrap">
                    The Urban Grill
                  </div>
                </div>
              </div>

              <div className="absolute top-1/3 right-1/4">
                <div className="relative">
                  <div className="w-6 h-6 bg-blue-500 rounded-full border-2 border-white shadow-lg cursor-pointer hover:scale-110 transition-transform" />
                  <div className="absolute -top-8 -left-4 bg-white px-2 py-1 rounded text-xs font-medium shadow-lg whitespace-nowrap">
                    Skyline Bar
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Current Location Button */}
          <Button
            variant="secondary"
            size="icon"
            className="absolute bottom-4 right-4 shadow-lg"
          >
            <Navigation className="w-4 h-4" />
          </Button>

          {/* List View Toggle - Mobile */}
          <Button
            variant="secondary"
            className="absolute bottom-4 left-4 shadow-lg lg:hidden"
            onClick={() => setIsListOpen(true)}
          >
            <List className="w-4 h-4 mr-2" />
            Show List
          </Button>
        </div>

        {/* Places List Sidebar - Desktop */}
        <div className="hidden xl:block w-96 border-l bg-background overflow-y-auto">
          <div className="p-4">
            <h2 className="text-lg font-semibold mb-4">
              Nearby Places ({filteredPlaces.length})
            </h2>
            <div className="space-y-4">
              {filteredPlaces.map((place) => (
                <Card
                  key={place.id}
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => setSelectedPlace(place)}
                >
                  <CardContent className="p-4">
                    <div className="flex gap-3">
                      <img
                        src={place.image}
                        alt={place.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-1">
                          <h3 className="font-semibold text-sm truncate">
                            {place.name}
                          </h3>
                          <Badge variant="secondary" className="text-xs">
                            {place.distance}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground text-sm mb-2">
                          {place.type}
                        </p>
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                            <span>{place.rating}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1 text-muted-foreground">
                              <Clock className="w-3 h-3" />
                              <span>Until {place.openUntil}</span>
                            </div>
                            <span className="font-semibold">{place.price}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile List View Sheet */}
        <Sheet open={isListOpen} onOpenChange={setIsListOpen}>
          <SheetContent side="bottom" className="h-[80vh] p-8">
            <SheetHeader className="flex-row items-center justify-between mb-4">
              <div>
                <SheetTitle>Nearby Places</SheetTitle>
                <SheetDescription>
                  {filteredPlaces.length} places found
                </SheetDescription>
              </div>
            </SheetHeader>

            <div className="space-y-3 overflow-y-auto h-full pb-4 p-4">
              {filteredPlaces.map((place) => (
                <Card
                  key={place.id}
                  className="cursor-pointer"
                  onClick={() => {
                    setSelectedPlace(place);
                    setIsListOpen(false);
                  }}
                >
                  <CardContent className="p-3">
                    <div className="flex gap-3">
                      <img
                        src={place.image}
                        alt={place.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-1">
                          <h3 className="font-semibold text-sm">
                            {place.name}
                          </h3>
                          <Badge variant="secondary" className="text-xs">
                            {place.distance}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground text-xs mb-2">
                          {place.type}
                        </p>
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                            <span>{place.rating}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1 text-muted-foreground">
                              <Clock className="w-3 h-3" />
                              <span>Until {place.openUntil}</span>
                            </div>
                            <span className="font-semibold">{place.price}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </SheetContent>
        </Sheet>

        {/* Place Detail Sheet */}
        <Sheet
          open={!!selectedPlace}
          onOpenChange={(open) => !open && setSelectedPlace(null)}
        >
          <SheetContent side="right" className="w-full sm:max-w-md p-8">
            {selectedPlace && (
              <>
                <SheetHeader className="mb-6">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setSelectedPlace(null)}
                      className="h-8 w-8 p-0"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <SheetTitle>{selectedPlace.name}</SheetTitle>
                  </div>
                  <SheetDescription>{selectedPlace.type}</SheetDescription>
                </SheetHeader>

                <div className="space-y-6">
                  <img
                    src={selectedPlace.image}
                    alt={selectedPlace.name}
                    className="w-full h-48 rounded-lg object-cover"
                  />

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>{selectedPlace.rating} Rating</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>Open until {selectedPlace.openUntil}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{selectedPlace.distance} away</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">
                        {selectedPlace.price}
                      </span>
                      <span className="text-muted-foreground">avg. price</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Button className="w-full bg-primary hover:bg-primary/90">
                      Book Now
                    </Button>
                    <Button variant="outline" className="w-full">
                      Get Directions
                    </Button>
                  </div>
                </div>
              </>
            )}
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}

export default Maps;
