import { useRouter } from "expo-router";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";

export default function Planillas() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Planillas</Text>

      <TouchableOpacity onPress={() => router.push("/paraalumnos")}>
        <Image
          source={{ uri: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhNpgeyXWNWrvtVoqM63fD6zDkulOlycerOlEEv_r-DQQ_yts38xXaiQSnQwWZhYO6HHSo9dPToVsgXYAsGdZuQqMiE6wyL6FyWzn9vVJsEhIZ-2DRrh8aY_nSlc2JaopgRHz4lD7EjNnVzaCADiljSlvGSWgPUnfA7A_NhDcDSU6g-peLMQr89oXvTBQ/s320/Alumnos.png" }}
          style={styles.image}
          resizeMode="contain"
        />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/paraprofesores")}>
        <Image
          source={{ uri: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjHx7GezkNh7PupBxgdJk-Oj9mupykiR-GUZWwuNOHQJwykQE3FwT5bQvCFqgPTmOXje22vZbToZDU4mtuzDgyggiOM5_Jaj-aCY6TETtJtI9f3ssiAMiFfrTD8kQiX9ayccxmzhQG8lMqRMneO8rleqNtmSnxD0mWZmLco0sbFMQJcqRuW53c7goqEBQ/s320/Profesores.png" }}
          style={styles.image}
          resizeMode="contain"
        />
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", paddingVertical: 20, backgroundColor: "#ffffff" },
  title: { color: '#0d9488', fontWeight: '700', marginBottom: 5, fontSize: 33, textAlign: 'center' },
  image: { width: 320, height: 320, marginBottom: 20, backgroundColor: '#fff' },
});
