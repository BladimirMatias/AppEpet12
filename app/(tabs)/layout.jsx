import { Redirect } from "expo-router";

// This file used to be a group layout.
// It is now a simple redirect to avoid an extra page at "/layout".
export default function LegacyLayoutPage() {
  return <Redirect href="/inicio" />;
}
