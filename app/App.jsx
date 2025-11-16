import { Redirect } from "expo-router";

export default function App() {
  // Esta ruta de archivo se usa por expo-router como pantalla.
  // Redirigimos a la pantalla de inicio nativa (grupo (tabs) no forma parte del path).
  return <Redirect href="/inicio" />;
}
