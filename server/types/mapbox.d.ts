declare module "@mapbox/mapbox-sdk/services/geocoding" {
  import type { MapiClient } from "@mapbox/mapbox-sdk";

  export default function createGeocodingClient(
    client: MapiClient
  ): any;
}