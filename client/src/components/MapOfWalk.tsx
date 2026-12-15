import { useEffect, useMemo, useRef } from "react";
import { useParams } from "react-router-dom";
import mapboxgl, { GeoJSONSource, MapMouseEvent } from "mapbox-gl";
import type { Point } from "geojson";
import "mapbox-gl/dist/mapbox-gl.css";
import useWalk from "../hooks/useWalk";
// import useUser from "../hooks/useUser";

interface MapProps {
  className?: string;
  mapStyle?: string;
}

const MapOfWalk = ({ className, mapStyle }: MapProps) => {
  const mapBoxToken = import.meta.env.VITE_MAPBOX_TOKEN;
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const { id } = useParams(); 
  const { data: walk } = useWalk(id);

  const geoJson: GeoJSON.FeatureCollection = useMemo(() => ({
    type: "FeatureCollection",
    features: walk
      ? [
          {
            type: "Feature",
            geometry: walk.geometry,
            properties: {
              id: walk._id,
              title: walk.title,
              location: walk.location,
              description: walk.description,
              popUpMarkup: `
                <div class="relative -top-20 min-w-60 overflow-hidden rounded-xl border border-[#687653] bg-[#263522] font-mono text-[#f4f1e8] shadow-2xl">

                  <div class="flex items-center justify-between border-b border-[#526346] bg-[#41533b] px-4 py-2">
                    <span class="text-[10px] font-bold tracking-[0.2em] text-[#e2c77a]">
                      PB. FIELD OPS.
                    </span>
                    <span class="text-[10px] tracking-wider text-[#ded7c1]">
                      WALK RECORD
                    </span>
                  </div>

                  <div class="p-4">
                    <h3 class="mb-3 text-lg font-bold leading-snug text-white">
                      <a href="/walks/${walk._id}" class="no-underline transition-colors hover:text-[#e2c77a]">
                        ${walk.title}
                      </a>
                    </h3>

                    <div class="mb-3 h-px bg-[#687653]"></div>

                    <p class="text-left text-xs leading-relaxed text-[#ded7c1]">
                      ${walk.description.substring(0, 70)}...
                    </p>

                    <div class="mt-4 flex items-center gap-2 rounded-md border border-[#526346] bg-[#35452f] p-2 text-xs text-[#e2c77a]">
                      <span>📍</span>
                      <span class="text-[#f4f1e8]">${walk.location}</span>
                    </div>

                    <a href="/walks/${walk._id}" class="mt-4 flex items-center justify-between rounded-md border border-[#687653] bg-[#41533b] px-3 py-2 text-xs font-bold tracking-widest text-[#f4f1e8] no-underline transition-colors hover:bg-[#526b49]">
                      <span>EXPLORE WALK</span>
                      <span>→</span>
                    </a>
                  </div>

                </div>
              `,
            },
          }
        ]
      : [],
  }), [walk]);

  useEffect(() => {
    if (!mapContainerRef.current || !walk) return;

    mapboxgl.accessToken = mapBoxToken;

    // console.log("Walks:", walk);

    const map = new mapboxgl.Map({
      container: mapContainerRef.current!,
      style: `mapbox://styles/mapbox/${mapStyle}`,
      center: walk.geometry.coordinates,
      zoom: 7.5
    });

    mapRef.current = map;

    map.addControl(new mapboxgl.NavigationControl({}));

    map.on('load', () => {
      map.addSource('walks', {
        type: 'geojson',
        data: geoJson,
        cluster: true,
        clusterMaxZoom: 14, // Max zoom to cluster points on
        clusterRadius: 50 // Radius of each cluster when clustering points (defaults to 50)
      });

      map.addLayer({
        id: 'clusters',
        type: 'circle',
        source: 'walks',
        slot: 'top',
        filter: ['has', 'point_count'],
        paint: {
          'circle-color': [
            'step',
            ['get', 'point_count'],
            '#51bbd6',
            5,
            '#f1f075',
            10,
            '#00fa9a',
            15,
            '#f28cb1'
          ],
          'circle-radius': [
            'step',
            ['get', 'point_count'],
            15,
            5,
            25,
            10,
            35,
            15,
            40
          ]
        }
      });

      map.addLayer({
        id: 'cluster-count',
        type: 'symbol',
        source: 'walks',
        filter: ['has', 'point_count'],
        layout: {
          'text-field': ['get', 'point_count_abbreviated'],
          'text-font': ['DIN Offc Pro Medium', 'Arial Unicode MS Bold'],
          'text-size': 12
        }
      });

      map.addLayer({
        id: 'unclustered-point',
        type: 'circle',
        source: 'walks',
        filter: ['!', ['has', 'point_count']],
        paint: {
          'circle-color': '#11b4da',
          'circle-radius': 8,
          'circle-stroke-width': 3,
          'circle-stroke-color': '#00FFFF'
        }
      });

    // inspect a cluster on click
      map.on('click', 'clusters', (e: MapMouseEvent) => {
        console.log("Cluster clicked!!!");
        const features = map.queryRenderedFeatures(e.point, {
            layers: ['clusters']
        });
        const cluster = features[0];
        if (!cluster) return;

        const clusterId = cluster.properties?.cluster_id;

        if (typeof clusterId !== 'number') return;

        const source = map.getSource('walks') as GeoJSONSource;

        source.getClusterExpansionZoom(
          clusterId,
          (err, zoom) => {
            if (err || zoom == null) return;

            map.easeTo({
              // center: features[0].geometry.coordinates,
              center: (cluster.geometry as Point).coordinates as [number, number],
              zoom: zoom
            });
          }
        );
      });

      map.on('click', 'unclustered-point', (e: MapMouseEvent) => {
        const feature = e.features?.[0];
        if (!feature) return;
        console.log("Point clicked!", feature.properties); // Check what's inside!

        const popUpMarkup = feature.properties?.popUpMarkup as string | undefined;
        if (!popUpMarkup) return;

        const coordinates = feature.geometry.type === "Point"
          ? (feature.geometry as Point).coordinates.slice() as [number, number]
          : null;
        if (!coordinates) return;

        // Ensure that if the map is zoomed out such that
        // multiple copies of the feature are visible, the
        // popup appears over the copy being pointed to.
        if (['mercator', 'equirectangular'].includes(map.getProjection().name)) {
            while (Math.abs(e.lngLat.lng - coordinates[0]) > 180) {
                coordinates[0] += e.lngLat.lng > coordinates[0] ? 360 : -360;
            }
        }
        new mapboxgl.Popup()
            .setLngLat(coordinates)
            .setHTML(popUpMarkup)
            .addTo(map);
      });

      map.on('mouseenter', 'clusters', () => {
          map.getCanvas().style.cursor = 'pointer';
      });
      map.on('mouseleave', 'clusters', () => {
          map.getCanvas().style.cursor = '';
      });
    });

    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
    }
  }, [geoJson, mapBoxToken, mapStyle, walk]);

  return (
    <>
      <section aria-label="Map" className={`flex items-center justify-center text-center not-[]:
        mx-auto h-full w-full max-w-6xl rounded-md z-50 mb-8 `}
      >
        <div className="absolute inset-0 z-50 pointer-events-none rounded-lg inset-shadow-[0_0_20px_rgba(65,83,59,0.85)]" />
        <div ref={mapContainerRef} className={`${className ?? ""} h-full w-full rounded-lg shadow-[#41533b] 
        `}/>
      </section>
    </>
  );
};

export default MapOfWalk;