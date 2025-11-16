import { Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Contacto() {
  const open = (url) => Linking.openURL(url);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>CONTACTO</Text>

      <View style={styles.links}>
        <Text style={styles.label}>DIRECCIÓN:</Text>
        <TouchableOpacity onPress={() => open("mailto:direccion@epet12smandes.edu.ar")}>
          <Text style={styles.link}>direccion@epet12smandes.edu.ar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.links}>
        <Text style={styles.label}>SECRETARÍA:</Text>
        <TouchableOpacity onPress={() => open("mailto:secretaria@epet12smandes.edu.ar")}>
          <Text style={styles.link}>secretaria@epet12smandes.edu.ar</Text>
        </TouchableOpacity>
        <Text style={styles.tel}>(02972) 42-8433</Text>
      </View>

      <View style={styles.links}>
        <Text style={styles.label}>PRECEPTORÍA:</Text>
        <TouchableOpacity onPress={() => open("mailto:preceptoria@epet12smandes.edu.ar")}>
          <Text style={styles.link}>preceptoria@epet12smandes.edu.ar</Text>
        </TouchableOpacity>
        <Text style={styles.tel}>(2972) 42-2570</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 30, gap: 16, backgroundColor: "#f7f7f7", minHeight: '80%' },
  title: { fontSize: 35, color: "#0d9488", fontWeight: "600", textAlign: "center", marginBottom: 25 },
  links: { maxWidth: 700, alignSelf: 'center', alignItems: 'flex-start', width: '100%', gap: 8 },
  label: { fontSize: 18, color: "#374151", fontWeight: '700', textAlign: 'left' },
  link: { color: "#118799", fontSize: 18, textDecorationLine: 'underline' },
  tel: { fontSize: 18, color: "#374151" },
});
