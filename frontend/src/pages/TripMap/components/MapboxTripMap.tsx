import { useEffect, useRef, useState } from "react";
import 'mapbox-gl/dist/mapbox-gl.css';
import '@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css';
import mapboxgl, {Marker} from 'mapbox-gl';

const MapboxTripMap = ({markers, callback}: {markers: Array<{marker: Marker, key: string}>, callback: any}) => {
    mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN;

    const mapContainer = useRef<HTMLDivElement | null>(null);
    const map = useRef<mapboxgl.Map | null>(null);
    const [lng, setLng] = useState(-123.113952);
    const [lat, setLat] = useState(49.2608724);
    const [zoom, setZoom] = useState(9);

    console.log("map refresh");
    useEffect(() => {
        if (map.current || !mapContainer.current) return; // initialize map only once
        map.current = new mapboxgl.Map({
            container: mapContainer.current,
            style: 'mapbox://styles/mapbox/streets-v12',
            center: [lng, lat],
            zoom: zoom,
            attributionControl: false,
        });


        map.current.addControl(new mapboxgl.AttributionControl({
            customAttribution: 'Trek'
        }));
    });

    useEffect(() => {
        if (!map.current) {
            return; // wait for map to initialize
        } else {
            map.current.on("move", () => {
                const lngValue = map.current?.getCenter()?.lng
                const latValue = map.current?.getCenter()?.lat
                const zoomValue = map.current?.getZoom()
                if (lngValue && latValue && zoomValue) {
                    setLng(Number(lngValue));
                    setLat(Number(latValue));
                    setZoom(Number(zoomValue));
                }
            });

            for (let {marker, key} of markers) {
                marker.addTo(map.current);
                marker.getElement().addEventListener("click", () => callback(key));
            }
        }
    });


    return (
        // <div className='h-full w-full' style={{ position: 'relative' }}>
            <div ref={mapContainer} className="h-full" />
        // </div>
    );
};

export default MapboxTripMap;