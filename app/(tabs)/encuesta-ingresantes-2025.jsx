import { Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Encuesta() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>ENCUESTA A INGRESANTES A 1° AÑO - 2025</Text>
      <Image
        source={{ uri: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhDtixURIJx530FUznieSNqsRJoowjWr-75MxukoCcgESrF-F6EYqV2_GhOF84rdhyuCPWsn-iW8HqyI7KTKxGGN81sBybJNClHnUPUEU7vjQgddfSnSKFcGYgI8dlopmf2JqyliBJzccZ6UGeuNksG8-6Pnn8_nC_QpdfAeS4Cp5maSq6Ch17-IyHQ7Qn0/w175-h175/Bienvenidos%202025.jpg" }}
        style={styles.image}
      />
      <View style={styles.links}>
        <Text style={styles.text}>Estimadas familias y estudiantes de ambas sedes:</Text>
        <Text style={styles.text}>
          Queremos darles la bienvenida y pedirles que completen esta encuesta acompañados de un adulto responsable. Completar todos los campos nos permite mantener un contacto más estrecho con ustedes y sus familias.
        </Text>
        <Text style={styles.text}>El formulario es para quienes ya tienen vacante en el establecimiento.</Text>
      </View>
      <TouchableOpacity onPress={() => Linking.openURL("https://docs.google.com/forms/d/e/1FAIpQLSeCIbllBDnjiaJmGlM_taAmguzCdwsUeHBi79W4fwRYJS-oPw/viewform")}>
        <Text style={styles.link}>ENCUESTA AQUÍ</Text>
      </TouchableOpacity>
      <Text style={styles.text}>Muchas gracias.</Text>
      <Text style={[styles.text, { fontWeight: "700" }]}>Equipo Directivo</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: "center", backgroundColor: "#f7f7f7", minHeight: '80%' },
  title: { fontSize: 35, color: "#0d9488", fontWeight: "700", textAlign: "center", marginBottom: 10 },
  image: { width: 175, height: 175, borderRadius: 12, marginVertical: 24 },
  links: { maxWidth: 700, alignItems: 'center' },
  text: { color: "#374151", fontSize: 18, textAlign: 'left', lineHeight: 24, letterSpacing: -0.1, marginBottom: 16 },
  link: { color: "#118799", fontSize: 20, fontWeight: '700', textDecorationLine: 'none', marginVertical: 32 },
});