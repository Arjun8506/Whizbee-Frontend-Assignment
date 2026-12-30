import { Feature } from "ol";
import { Point } from "ol/geom";
import { fromLonLat } from "ol/proj";
import { Vector as VectorSource } from "ol/source";
import { Icon, Style } from "ol/style";
import { generateVessels, type Vessel } from "../data/generateVessels";

const SPEED_UP = 100;

const arrow = encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10">' +
    '<path d="M5 0 L9 10 L5 8 L1 10 Z" fill="green"/></svg>',
);

const styles = Array.from(
  { length: 360 },
  (_, degrees) =>
    new Style({
      image: new Icon({
        src: `data:image/svg+xml,${arrow}`,
        rotation: (degrees * Math.PI) / 180,
      }),
    }),
);

export function createVesselSource() {
  const features = generateVessels(10000).map((vessel) => {
    const feature = new Feature({
      geometry: new Point(fromLonLat([vessel.lon, vessel.lat])),
      vessel,
    });
    feature.setStyle(styles[vessel.heading]);
    return feature;
  });

  return new VectorSource({ features });
}

export function moveVessels(source: VectorSource, seconds: number) {
  const timestamp = new Date().toISOString();

  for (const feature of source.getFeatures()) {
    const vessel: Vessel = feature.get("vessel");
    if (vessel.sog === 0) continue;

    const degrees = (vessel.sog * seconds * SPEED_UP) / 3600 / 60;
    const course = (vessel.cog * Math.PI) / 180;
    const latRadians = (vessel.lat * Math.PI) / 180;

    vessel.lat += degrees * Math.cos(course);
    vessel.lon += (degrees * Math.sin(course)) / Math.cos(latRadians);
    vessel.lon = ((vessel.lon + 540) % 360) - 180;
    vessel.timestamp = timestamp;

    (feature.getGeometry() as Point).setCoordinates(
      fromLonLat([vessel.lon, vessel.lat]),
    );
  }
}
