import { Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ClasesDeConsultas() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>CLASES DE CONSULTAS</Text>
      <Image
        source={{ uri: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiTF5Z2bjXKAqvWEjh215vvS0WHITGe-1Og5wWBKffxQfvXvdllLlCvfSk7-Vo4fd24wxhkwaIt2OLXD_rqqApfvEx9P_12BwOn89Xikr2Zue-rumzRnqa4-6O9esHzQ4e-EBRllmSvu2dC/w169-h169/Clases+de+consulta.jpg" }}
        style={styles.icon}
      />

      <View style={{ gap: 10 }}>
        <Text style={styles.text}>
          <Text style={styles.bold}>¿Qué son las clases de consulta?</Text> Son espacios donde el jefe de departamento de cada área ayuda a los estudiantes con dudas sobre temas particulares de la materia.
        </Text>
        <Text style={styles.text}>
          <Text style={styles.bold}>¿Quiénes pueden asistir?</Text> Todos los estudiantes de la escuela, sin importar si el jefe de departamento es su docente de aula.
        </Text>
        <Text style={styles.text}>
          <Text style={styles.bold}>¿En qué horarios?</Text> A continuación se detallan los horarios por departamento. Ser puntuales y llevar dudas registradas facilita la dinámica.
        </Text>
      </View>

      <TouchableOpacity onPress={() => Linking.openURL("https://drive.google.com/file/d/1IXM1omCHXBMuqNZ173LYBlcJxxCcodHO/view")}>
        <Image
          source={{ uri: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgz2ILulapT5DecUJdOPfCEx0W7PaSHCLlHoNWn3JwN81SoMNjaudgMXlc-7sEh8-hvuC0wSzrOKygkE3WnuStCkYqJ_DmU4rUf-k528Yhvh4vr9edeF4BXXzs38S8crlaNwxq5ZJyukRJ7C9Lt-O6rD0jniPrqSHY9qncuLGuItzqfpQVLIaVtA6tXo-5X/s320/Horarios%20de%20consulta.png" }}
          style={styles.banner}
          resizeMode="contain"
        />
      </TouchableOpacity>
      <Text style={styles.helper}>(HACER CLICK SOBRE LA IMAGEN PARA AMPLIAR)</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: "center", gap: 12, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "700" },
  icon: { width: 169, height: 169, borderRadius: 12 },
  text: { color: "#333", fontSize: 16 },
  bold: { fontWeight: "700" },
  banner: { width: 320, height: 320, borderRadius: 12, marginTop: 8, backgroundColor: '#f9fafb', alignSelf: 'center' },
  helper: { color: "#666", fontSize: 12 },
});