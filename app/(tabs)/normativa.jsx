import { Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Normativa() {
  const items = [
    ["Ley 14473, Estatuto Docente", "https://drive.google.com/file/d/1jnApEX_BAbvTbpHgxCywGpkDbP5jvE2J/view"],
    ["Decreto Nacional 8188, Reglamentación Estatuto Docente", "https://drive.google.com/file/d/1u1XcWDy2eJCe84tSUq96UgspLkpPe7Zm/view"],
    ["Nota Múltiale 06 - 14. Sobre cumplimiento Horario personal", "https://drive.google.com/file/d/1jGmNoJk4t8qsk71WbpNQT_VaNgxWMv-k/view"],
    ["Reglamento CONET - Funciones del personal", "https://drive.google.com/file/d/1OlDQZi0FoIJNHHgHzMywXEsYPruJ2EBZ/view"],
    ["Resolución 0151 - 10", "https://drive.google.com/file/d/1aHbfy36tqT0lud9l0jAcQtHz01tJxPis/view"],
    ["Resolución 0151 - Anexo - Cap. 4", "https://drive.google.com/file/d/1Sp8JuW6gvs0v_Iv4YUyePwnYSGNcI528/view"],
    ["Resolución 1062/11 Funciones del personal - 1", "https://drive.google.com/file/d/1zNvs0tV-73sbrfdWgqQqpst5YX-agYw2/view"],
    ["Resolución 1062/11 Funciones del personal - 2", "https://drive.google.com/file/d/1DAJYLVfNiDiErZGnsnNb1AyPYWNRR-kh/view"],
    ["Resolución 1062/11 Funciones del personal - 3", "https://drive.google.com/file/d/1fOTaWAGL97UaowTuLGGEoWh9oBSO_1-s/view"],
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>NORMATIVA</Text>
      <View style={styles.links}>
        {items.map(([label, url], i) => (
          <TouchableOpacity key={i} onPress={() => Linking.openURL(url)}>
            <Text style={styles.link}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 24, paddingVertical: 38, backgroundColor: "#f7f7f7", minHeight: '100%', alignItems: 'center' },
  title: { fontSize: 34, color: '#0d9488', fontWeight: "700", textAlign: "center", marginBottom: 32 },
  links: { width: '100%', maxWidth: 640 },
  link: { color: "#222", fontSize: 20, lineHeight: 28, textAlign: 'left', paddingVertical: 10, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#d1d5db' },
});
