import { useState } from "react";
import { Game } from "./components/Game";
import { Welcome } from "./components/Welcome";
import { useCompass } from "./hooks/useCompass";

export function App() {
  const compass = useCompass();
  const [started, setStarted] = useState(false);

  return started ? (
    <Game compass={compass} onHome={() => setStarted(false)} />
  ) : (
    <Welcome names={compass.labels} onBegin={() => setStarted(true)} />
  );
}
