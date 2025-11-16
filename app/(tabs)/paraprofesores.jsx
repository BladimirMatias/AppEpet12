import { Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ParaProfesores() {
  const items = [
    ["ALTA DOCENTE", "https://docs.google.com/forms/d/e/1FAIpQLScL6x1J06SFwZ76zda94eBQynUN7JVON5TXH1Q_9Q7vLrwQhA/viewform"],
    ["ACTA JEFATURA", "https://drive.google.com/file/d/1RCahuIAryWc_8o323N7L5mmyXcxYxNb0/view?usp=sharing"],
    ["ACTUALIZACIÓN DE DOMICILIO", "https://drive.google.com/file/d/1Nc4C5AfHfr-6nXsE7FJL7oAebYX4SKrN/view?usp=sharing"],
    ["CIRCULAR 19 BPN (Apertura/modificación cuenta haberes)", "https://drive.google.com/file/d/1NXtd2SMCXSQvTlRFAAp7Y-7dxXe_6JuB/view?usp=sharing"],
    ["D.D.J.J. CARGAS FAMILIARES", "https://drive.google.com/file/d/1rbAHa9paNYqnhqMle8yM8C6RWgbE9hag/view?usp=sharing"],
    ["D.D.J.J. DATOS PERSONALES", "https://drive.google.com/file/d/1Axu5oTTE5lsyfIHf7300SdPdG6JTcOYT/view?usp=sharing"],
    ["D.D.J.J. DE CARGOS Y ACTIVIDADES (PARA COMPLETAR MANUALMENTE)", "https://drive.google.com/file/d/1jNw7BUt17YwxCqOrJGKOSINXcv0vM8fm/view?usp=sharing"],
    ["D.D.J.J. DE CARGOS Y ACTIVIDADES (PARA COMPLETAR EN PC)", "https://docs.google.com/spreadsheets/d/1MAaaJjgIt-S1b_NM-ftGuvKYPdcO7vhd/edit?usp=drive_link&ouid=110158826101003898487&rtpof=true&sd=true"],
    ["SOLICITUD 8°D", "https://drive.google.com/file/d/19l7r2T1PUQvSKZbBoq3jkttJIMdbF1Y4/view?usp=sharing"],
    ["EXAMEN DE APTITUD PSICOFÍSICA", "https://drive.google.com/file/d/1tzTVQypNXZqghmWL4luH9RCrsa7hM-Mo/view?usp=sharing"],
    ["SOLICITUD DE LICENCIA FORM 003", "https://drive.google.com/file/d/1a2LAAx0dEUItTRx8SBJLVLcuqQycjxAJ/view?usp=sharing"],
    ["SOLICITUD DE LICENCIA PL2", "https://drive.google.com/file/d/1gNeMlIac51cIDOFI5lYJUwMW0Ov0YEOm/view?usp=sharing"],
    ["SOLICITUD DE VACACIONES (DENTRO DEL PERÍODO REGULAR)", "https://docs.google.com/forms/d/e/1FAIpQLSe0NUvjMRthHERj8GMyhTTBceshsMqGLKrcLb22ry6vSCKPvg/viewform?usp=sf_link"],
    ["RENUNCIA POR RAZONES PARTICULARES", "https://drive.google.com/file/d/1vT5EmMyHwfa6WtKSHQeADcWDeGaElg0J/view?usp=share_link"],
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>PLANILLAS PARA PROFESORES</Text>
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