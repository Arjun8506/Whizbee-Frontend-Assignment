import { useState } from "react";
import type { Map as OlMap } from "ol";
import { Map, VectorLayer } from "react-openlayers";
import "react-openlayers/dist/index.css";
import VesselDetails from "./components/VesselDetails";
import { useAppContext } from "./context/AppContext";

function App() {
  const [map, setMap] = useState<OlMap | null>();
  const { vesselSource } = useAppContext();

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      <h1 style={{ padding: 12, fontSize: 20, textAlign: "center" }}>
        Whizbee Frontend assignment: 10,000 moving vessels
      </h1>
      <Map ref={setMap} style={{ flex: 1 }}>
        <VectorLayer source={vesselSource} />
      </Map>
      {map && <VesselDetails map={map} />}
    </div>
  );
}

export default App;
