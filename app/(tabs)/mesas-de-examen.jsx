import { Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const MesasDeExamen = () => {
  return (
    <ScrollView contentContainerStyle={styles.page}>
      <View style={styles.container}>
        <Text style={styles.title}>MESAS DE EXAMEN</Text>
        <Text style={styles.text}>
          Estimados profesores, padres y estudiantes: Encontrarán aquí las fechas y horarios de las próximas mesas de examen a tomarse en la escuela. Puede haber cambios de último momento. Revise versiones actualizadas del documento.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => Linking.openURL("https://epet12smandes.blogspot.com/p/mesas-de-examen.html")}
        >
          <Text style={styles.buttonText}>MESAS DE EXAMEN</Text>
        </TouchableOpacity>

        <View style={styles.atencion}>
          <Text style={{ fontWeight: '700' }}>ATENCIÓN:</Text>
          <Text style={styles.textSmall}>
            Los días y horarios están condicionados a disponibilidad y superposición. Revise si existieran cambios hasta último momento.
          </Text>
          <Image source={{ uri: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgh6fv3cZZh02I5QU2r8roVdxR-BggGPkC4qvzinMyGY-uJDwVW1Z6JsW09Fy47RY0AmDvEEIc3j2gH3KrU2zBKUrusoTvxv0Hwi_V78vdBx-6Mm9MY64vmseTzhv2KwE77UkYuRgzx0YFC/s200/atencin.png" }} style={styles.imgAtencion} />
        </View>

        <View style={styles.importante}>
          <Text style={{ fontWeight: '700' }}>IMPORTANTE:</Text>
          <Text style={styles.textSmall}>
            Sr. Docente: si se reincorpora tras una licencia antes de la fecha de las mesas, es su responsabilidad reemplazar al suplente aunque la publicación no esté actualizada.
          </Text>
          <Text style={styles.textSmall}>
            Estudiantes y Docentes: la espera para rendir es de 30 minutos. Si tarda más, debe justificar para reprogramar.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  page: { padding: 0 },
  container: { maxWidth: 700, width: '100%', alignSelf: 'center', marginTop: 0, marginBottom: 32, padding: 24, backgroundColor: '#fff', borderRadius: 16, shadowColor: '#000', shadowOpacity: 0.08, shadowOffset: {width:0,height:2}, shadowRadius: 16, alignItems: 'center' },
  title: { fontSize: 35, fontWeight: '600', color: '#1a237e', textAlign: 'center', marginBottom: 14 },
  subtitle: { fontSize: 20, fontWeight: '600', marginVertical: 16, color: '#283593', textAlign: 'center' },
  text: { fontSize: 20, color: '#222', marginBottom: 10, lineHeight: 26, textAlign: 'center', fontWeight: '450' },
  textSmall: { fontSize: 17, color: '#6d4c00' },
  imglinks: { gap: 18, justifyContent: 'center', alignItems: 'center', marginVertical: 18 },
  img: { width: 330, height: 65, borderRadius: 10, backgroundColor: '#f5f5f5', marginBottom: 30 },
  imglink: { width: '100%', justifyContent: 'center' },
  proximamente: { fontSize: 21, fontWeight: '700', color: '#d32f2f', marginVertical: 18, textAlign: 'center' },
  button: {
    marginTop: 22,
    marginBottom: 18,
    backgroundColor: '#22b027ff',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    width: '90%',
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
  },
  buttonText: { color: '#fff', fontWeight: '700', letterSpacing: 0.6, fontSize: 18, textAlign: 'center' },
  atencion: { backgroundColor: '#fffde7', borderLeftWidth: 5, borderLeftColor: '#fbc02d', padding: 14, marginVertical: 18, borderRadius: 8, width: '100%' },
  imgAtencion: { width: 90, height: 90, alignSelf: 'center', marginTop: 12 },
  importante: { backgroundColor: '#e3f2fd', borderLeftWidth: 5, borderLeftColor: '#1976d2', padding: 14, marginVertical: 18, borderRadius: 8, width: '100%' },
});

export default MesasDeExamen;
