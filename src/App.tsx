import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { GameProvider } from "./state/GameContext";
import { Welcome } from "./screens/Welcome";
import { MapScreen } from "./screens/Map";
import { MissionGate } from "./screens/MissionGate";

export default function App() {
  return (
    <GameProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/map" element={<MapScreen />} />
          <Route path="/mission/:id" element={<MissionGate />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </GameProvider>
  );
}
