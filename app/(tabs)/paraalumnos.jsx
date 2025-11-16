import { Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ParaAlumnos() {
  const items = [
    ["SOLICITUD DE MATRICULA", "https://drive.google.com/file/d/1DyW0zw7QQb_vNBCjEUr_BWQ7QDyysTmH/view"],
    ["HOJA DE RUTA", "https://drive.google.com/file/d/0Bwqi2nNAjvfrWkt1eEN2U0lYWTVHa3hTLTZWQVFiWXExSnJr/view?resourcekey=0-uiz6HimhbuifjtCWmiNIMw"],
    ["PLANILLA MÉDICA", "https://drive.google.com/file/d/1Yrw5VacYkANux0GP7B685xkiBmfMdWFr/view"],
    ["PLANILLA PARA RECURSANTES", "https://drive.google.com/file/d/1r1_FmOZ53RkoLeU4p4kO54h9ZuvR_Y1W/view"],
    ["PERMISO DE EXAMEN", "https://drive.google.com/file/d/1N3uN_UO1VrYCgX0iGcmQrDFevr6uDpqX/view"],
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>PLANILLAS PARA ALUMNOS</Text>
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
  container: { padding: 40, gap: 16, backgroundColor: "#f7f7f7", minHeight: '80%' },
  title: { fontSize: 36, color: '#0d9488', fontWeight: '700', textAlign: 'center', marginBottom: 40, paddingBottom: 6 },
  links: { alignItems: 'center' },
  link: { fontSize: 20, color: '#333', textDecorationLine: 'underline', textAlign: 'center', width: '100%', maxWidth: 600, marginBottom: 32 },
});
