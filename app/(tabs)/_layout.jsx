import { Slot, useRouter } from "expo-router";
import { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function TabsLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(0);
  const router = useRouter();

  return (
    <View style={styles.container}>
      <SafeAreaView
        edges={["top", "left", "right"]}
        style={styles.header}
        onLayout={(e) => setHeaderHeight(e.nativeEvent.layout.height)}
      >
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Abrir menú"
          onPress={() => setMenuOpen((prev) => !prev)}
          style={styles.menuIcon}
        >
          <Text style={styles.menuIconText}>☰</Text>
        </TouchableOpacity>

        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>E.P.E.T N° 12</Text>
          <Text style={styles.headerSubtitle}>
            App de comunicaciones de la institución
          </Text>
        </View>

        <Image
          source={{
            uri: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiwVz_An22ttdjU5FH-QPm_18b6kBOCIx6SC3j8dWlkn6rJtSsJ7GUJIyjNqcjfFY87OSAOycRDTwjN9ZTmDgkjl6Ox-ZJwEsYmC6yMbMRrtut5BvyUXqOmyYzye_DFQ5UcinJyNARpEl4sr5Kq2OYkeLZq9di_WiQ1jkR6zFmrdfrzdVxWjcv5xJnEzN-5/w1200-h630-p-k-no-nu/Logo%20con%20t%C3%ADtulo.png",
          }}
          style={styles.headerLogo}
          resizeMode="contain"
        />
      </SafeAreaView>

      {menuOpen && (
        <View style={[styles.menuOverlay, { top: headerHeight }]}>
          <View style={styles.menuRow}>
            <View style={styles.menuPanel}>
              <ScrollView contentContainerStyle={styles.menuContent}>
                <TouchableOpacity style={styles.menuItem} onPress={() => { setMenuOpen(false); router.push("/inicio"); }}>
                  <Text style={styles.menuItemText}>NOVEDADES</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.menuItem} onPress={() => { setMenuOpen(false); router.push("/horarios-de-clases"); }}>
                  <Text style={styles.menuItemText}>HORARIOS DE CLASES</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.menuItem} onPress={() => { setMenuOpen(false); router.push("/clases-de-consultas"); }}>
                  <Text style={styles.menuItemText}>CLASES DE CONSULTAS</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.menuItem} onPress={() => { setMenuOpen(false); router.push("/programas"); }}>
                  <Text style={styles.menuItemText}>PROGRAMAS</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.menuItem} onPress={() => { setMenuOpen(false); router.push("/correlatividades"); }}>
                  <Text style={styles.menuItemText}>CORRELATIVIDADES</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.menuItem} onPress={() => { setMenuOpen(false); router.push("/mesas-de-examen"); }}>
                  <Text style={styles.menuItemText}>MESAS DE EXAMEN</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.menuItem} onPress={() => { setMenuOpen(false); router.push("/planillas"); }}>
                  <Text style={styles.menuItemText}>PLANILLAS</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.menuItem} onPress={() => { setMenuOpen(false); router.push("/normativa"); }}>
                  <Text style={styles.menuItemText}>NORMATIVA</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.menuItem} onPress={() => { setMenuOpen(false); router.push("/equipo"); }}>
                  <Text style={styles.menuItemText}>EQUIPO</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.menuItem} onPress={() => { setMenuOpen(false); router.push("/contacto"); }}>
                  <Text style={styles.menuItemText}>CONTACTO</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.menuItem} onPress={() => { setMenuOpen(false); router.push("/encuesta-ingresantes-2025"); }}>
                  <Text style={styles.menuItemText}>ENCUESTA A INGRESANTES A 1° AÑO 2025</Text>
                </TouchableOpacity>
              </ScrollView>
            </View>
            <Pressable style={styles.menuBackdrop} onPress={() => setMenuOpen(false)} />
          </View>
        </View>
      )}

      <Slot />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingVertical: 20,
    backgroundColor: "#118799",
  },
  menuIcon: { padding: 8 },
  menuIconText: { fontSize: 26, color: "#fff" },
  headerTextContainer: { flex: 1, marginHorizontal: 12, alignItems: "center", justifyContent: 'center' },
  headerTitle: { fontSize: 27, fontWeight: "600", color: "#fff", margin: 0, textAlign: 'center' },
  headerSubtitle: { fontSize: 12, color: "#eaf8fa", textAlign: 'center' },
  headerLogo: { width: 72, height: 72 },
  menuOverlay: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "flex-start",
    flexDirection: "row",
    zIndex: 100,
    elevation: 10,
  },
  menuRow: { flex: 1, flexDirection: "row" },
  menuPanel: { width: "50%", backgroundColor: "#118799", paddingVertical: 8 },
  menuBackdrop: { flex: 1 },
  menuContent: { paddingBottom: 16 },
  menuItem: { paddingHorizontal: 16, paddingVertical: 18, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: "rgba(255,255,255,0.2)" },
  menuItemText: { fontSize: 16, color: "#fff" },
});
