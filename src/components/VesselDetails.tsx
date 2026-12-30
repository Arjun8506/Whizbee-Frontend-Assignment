import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Overlay, type Feature, type Map } from "ol";
import type { Point } from "ol/geom";
import type { Vessel } from "../data/generateVessels";

function VesselDetails({ map }: { map: Map }) {
  const [feature, setFeature] = useState<Feature<Point>>();
  const [vessel, setVessel] = useState<Vessel>();

  const [{ box, overlay }] = useState(() => {
    const box = document.createElement("div");
    const overlay = new Overlay({
      element: box,
      positioning: "bottom-center",
      offset: [0, -10],
    });
    return { box, overlay };
  });

  useEffect(() => {
    const onClick = (event: { pixel: number[] }) => {
      const clicked = map.forEachFeatureAtPixel(event.pixel, (f) => f, {
        hitTolerance: 5,
      }) as Feature<Point> | undefined;

      setFeature(clicked);
      setVessel(clicked && { ...clicked.get("vessel") });
      overlay.setPosition(clicked?.getGeometry()?.getCoordinates());
    };

    map.addOverlay(overlay);
    map.on("click", onClick);
    return () => {
      map.un("click", onClick);
      map.removeOverlay(overlay);
    };
  }, [map, overlay]);

  useEffect(() => {
    const point = feature?.getGeometry();
    if (!feature || !point) return;

    const update = () => {
      overlay.setPosition(point.getCoordinates());
      setVessel({ ...feature.get("vessel") });
    };

    point.on("change", update);
    return () => point.un("change", update);
  }, [feature, overlay]);

  if (!vessel) return null;

  return createPortal(
    <div className="vessel-card">
      <h3>{vessel.name}</h3>
      <p>MMSI: {vessel.mmsi}</p>
      <p>Latitude: {vessel.lat.toFixed(5)}</p>
      <p>Longitude: {vessel.lon.toFixed(5)}</p>
      <p>Speed: {vessel.sog} knots</p>
      <p>Course: {vessel.cog}°</p>
      <p>Heading: {vessel.heading}°</p>
      <p>Status: {vessel.navStatus}</p>
      <p>Updated: {new Date(vessel.timestamp).toLocaleTimeString()}</p>
    </div>,
    box,
  );
}

export default VesselDetails;
