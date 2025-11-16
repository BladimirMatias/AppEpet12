import { Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";

const Programas = () => {
  const abrir = (url) => Linking.openURL(url);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Programas</Text>

      <TouchableOpacity onPress={() => abrir("https://epet12smandes.blogspot.com/p/ciclo-basico.html")}>
        <Image source={{ uri: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj3OmuzRYOf9L8JSoyV1fM6Q8fhSHGfi4XG_F1s8EkAuJ4dWblSMBuWJrsITtRsp2fGDwEcznmTAoNTTUg9mO4IVHJ3eT0tNsbHiDHteC0azOY4vDEH45DLXQ76lYMnkJNP4kZKRd8YCNAq/s320/Ciclo+basico.png" }} style={styles.image} resizeMode="contain" />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => abrir("https://epet12smandes.blogspot.com/p/tecnico-mecanico-electricista.html")}>
        <Image source={{ uri: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjfGT1hUmWtyo3GBvG24DEI1uZJyiymienSM03Amsaj76ViHEfZ54_yTObSNJIvFGs1ELr_iM1py1Hropa_fG2OrfNFSD4nHeDqheTgjEhCJf58MqG9i6yebK9Wx78cHtMzD6A6VcrjxQwN/s320/Electro.png" }} style={styles.image} resizeMode="contain" />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => abrir("https://epet12smandes.blogspot.com/p/maestro-mayor-de-obras_10.html")}>
        <Image source={{ uri: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhi1_aTkGH8-8Xc1-4d9vf6wTIYfWGcf9iIhwKT9c7U6iE7b5YeTjCEgALlzAmPLoUIATBQoo3QhJcKj4KLp8Kd5Xl5vAaBFpOum49a96AknwiLQNYyGKp85VRCongBxPsxZnymmfRDwQ3o/s320/MMO.png".replace("l7170","l") }} style={styles.image} resizeMode="contain" />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => abrir("https://epet12smandes.blogspot.com/p/4-ano-5-ano-6-ano-arquitectura-i.html")}>
        <Image source={{ uri: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjhyFAGVY9vkm_d2A5hyVtQs1nncY-gW0-7oSm_HG7XRj-2ybGzCgALmSsQHL92qMuSalKLAQj2OoT1B-tFSYho3gcmQNQoHy_LfedfhX-07don364PVyGBJnzgUTj_IQHixVhn1Zca9bJe/s320/Programacion.png" }} style={styles.image} resizeMode="contain" />
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: "center", paddingVertical: 18, backgroundColor: "#ffffff" },
  title: { color: '#0d9488', fontWeight: '700', marginBottom: 10, fontSize: 29 },
  image: { width: 320, height: 320, marginBottom: 20, backgroundColor: '#fff' },
});

export default Programas;
