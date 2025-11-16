import { Redirect } from "expo-router";

// Legacy web layout replaced with Expo Router-friendly component.
// This prevents bundling errors from web-only imports.
export default function Layout() {
  return <Redirect href="/inicio" />;
}
