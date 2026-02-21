declare namespace google.maps.places {
    interface PlaceResult {
      address_components?: Array<{
        long_name: string;
        short_name: string;
        types: string[];
      }>;
    }
  }