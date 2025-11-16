import { Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";

const HorariosDeClase = () => {
  const abrirEnlace = (url) => {
    Linking.openURL(url);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Horarios de Clase</Text>

      <TouchableOpacity onPress={() => abrirEnlace("https://epet12smandes.blogspot.com/p/horarios-ciclo-basico.html")}>
        <Image
          source={{ uri: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj3OmuzRYOf9L8JSoyV1fM6Q8fhSHGfi4XG_F1s8EkAuJ4dWblSMBuWJrsITtRsp2fGDwEcznmTAoNTTUg9mO4IVHJ3eT0tNsbHiDHteC0azOY4vDEH45DLXQ76lYMnkJNP4kZKRd8YCNAq/s320/Ciclo+basico.png" }}
          style={styles.image}
          resizeMode="contain"
        />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => abrirEnlace("https://epet12smandes.blogspot.com/p/horarios-electro.html")}>
        <Image
          source={{ uri: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjfGT1hUmWtyo3GBvG24DEI1uZJyiymienSM03Amsaj76ViHEfZ54_yTObSNJIvFGs1ELr_iM1py1Hropa_fG2OrfNFSD4nHeDqheTgjEhCJf58MqG9i6yebK9Wx78cHtMzD6A6VcrjxQwN/s320/Electro.png" }}
          style={styles.image}
          resizeMode="contain"
        />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => abrirEnlace("https://epet12smandes.blogspot.com/p/horarios-mmo.html")}>
        <Image
          source={{ uri: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjPCqlmFh1KxRZXC0dlo4temcek_vVjYAhJRZs9WEPIagwSi_PUWb3QeOauLQHWDBqvZkCwGXN3oU5Mmv0xVEBg4eJtmgCJOhhJTWStYzQaG9C0PTqQF9KXDcckC4aHIP7IrZLh7170q6kO/s320/MMO.png" }}
          style={styles.image}
          resizeMode="contain"
        />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => abrirEnlace("https://epet12smandes.blogspot.com/p/horarios-programacion.html")}>
        <Image
          source={{ uri: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjhyFAGVY9vkm_d2A5hyVtQs1nncY-gW0-7oSm_HG7XRj-2ybGzCgALmSsQHL92qMuSalKLAQj2OoT1B-tFSYho3gcmQNQoHy_LfedfhX-07don364PVyGBJnzgUTj_IQHixVhn1Zca9bJe/s320/Programacion.png" }}
          style={styles.image}
          resizeMode="contain"
        />
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginVertical: 6,
    color: "#0d9488",
  },
  image: {
    width: 320,
    height: 320,
    borderRadius: 10,
    backgroundColor: '#fff',
    alignSelf: 'center',
  },
});

export default HorariosDeClase;
