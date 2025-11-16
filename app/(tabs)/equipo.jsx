import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Equipo() {
    const items = [
        "Director: Arq. Pablo Chatruc",
        "Vice Director: Ing. Nicolás Alfonso",
        "Vice Director: M.M.O. Porf. Corina Acuña",
        "Regente de Cultura General: Prof. Daniela Morales",
        "Regente de Cultura Técnica: Prof. Nicolás Marinelli",
        "Sub Regente de Cultura Técnica: Arq. Mª Julia Gómez Tur",
        "Secretaria: Prof. Alicia Veneziale",
        "Jefe General de Taller: Prof. Raúl Videla",
        "Jefe de sección de taller: Tec. Mariela Espíndola Prof. Carolina Vicente",
        "Jefe de Programación: Ing. Eduardo Kunysz",
        "Jefe de Departamento de Mecánica: Ing. Fernando Astuni",
        "Jefe de Departamento de Electricidad: Téc. Claudio Sisti",
        "Jefe de Departamento de Construcciones - Práctica: Arq. Gastón Muñoz",
        "Jefe de Departamento de Construcciones - Teoría: Tec. Nicolás Catelli",
        "Jefe de Educación Física: Prof. Christian Aprea",
        "Coordinador Área Lenguaje y Producción Cultural: Prof. Cristina Bozzoli",
        "Jefe de Departamento de Idioma extranjero - Ingles: Prof. Paula Pilotti",
        "Coordinador Área Ciencias Sociales, Políticas y Económicas: Prof. Ronaldo Estevez",
        "Jefe de Departamento de Ciencias Sociales: Prof. Cintia Troncoso",
        "Coordinador Área Matematica e Informática: Prof. Daniela Montiveros",
        "Jefe de Departamento de Informática: Prof. Maximiliano Vasquez",
        "Jefe de Departamento de Matemática: Prof. Daniela Montiveros",
        "Coordinador Área Ciencias Naturales Prof. Fernanda Coquoz",
        "Jefe de Departamento de Ciencias Biológicas: Prof. Damián Rey",
        "Coordinador Área Tecnología: Prof. MMO Jonathan González",
        "Jefe de Dibujo: Arq. Micaela Vergara",
    ];

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Equipo</Text>
            <Image
                source={{ uri: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiwVz_An22ttdjU5FH-QPm_18b6kBOCIx6SC3j8dWlkn6rJtSsJ7GUJIyjNqcjfFY87OSAOycRDTwjN9ZTmDgkjl6Ox-ZJwEsYmC6yMbMRrtut5BvyUXqOmyYzye_DFQ5UcinJyNARpEl4sr5Kq2OYkeLZq9di_WiQ1jkR6zFmrdfrzdVxWjcv5xJnEzN-5/w146-h167/Logo%20con%20t%C3%ADtulo.png" }}
                style={styles.image}
            />
            <View style={{ gap: 8 }}>
                {items.map((t, i) => (
                    <Text key={i} style={styles.item}>{t}</Text>
                ))}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { padding: 20, gap: 16, backgroundColor: "#f7f7f7", minHeight: '80%' },
    title: { fontSize: 36, color: '#0d9488', fontWeight: "700", textAlign: "center", marginBottom: 24 },
    image: { width: 146, height: 167, borderRadius: 12, alignSelf: "center", marginBottom: 24 },
    item: { fontSize: 20, color: "#333", marginBottom: 8, textAlign: 'center' },
});