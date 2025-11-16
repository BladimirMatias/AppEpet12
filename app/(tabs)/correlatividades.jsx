import { Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";

const Correlatividades = () => {
  const abrir = (url) => Linking.openURL(url);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Correlatividades</Text>

      <TouchableOpacity onPress={() => abrir("https://drive.google.com/file/d/1hYIvSkrCnu-_Qv6rVFkVPu3_9in2CBdh/view")}>
        <Image
          source={{ uri: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjfGT1hUmWtyo3GBvG24DEI1uZJyiymienSM03Amsaj76ViHEfZ54_yTObSNJIvFGs1ELr_iM1py1Hropa_fG2OrfNFSD4nHeDqheTgjEhCJf58MqG9i6yebK9Wx78cHtMzD6A6VcrjxQwN/s320/Electro.png" }}
          style={styles.image}
          resizeMode="contain"
        />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => abrir("https://drive.g oogle.com/file/d/1V8Wvs_WVJ1j8eliECYnX1Uj54yF2nveF/view")}>
        <Image
          source={{ uri: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhi1_aTkGH8-8Xc1-4d9vf6wTIYfWGcf9iIhwKT9c7U6iE7b5YeTjCEgALlzAmPLoUIATBQoo3QhJcKj4KLp8Kd5Xl5vAaBFpOum49a96AknwiLQNYyGKp85VRCongBxPsxZnymmfRDwQ3o/s320/MMO.png".replace("l7l","l") }}
          style={styles.image}
          resizeMode="contain"
        />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => abrir("https://drive.google.com/file/d/1YuSZQ9lF_FaS6NFvrSdv_-mLFRQwJURw/view")}>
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
  container: { paddingVertical: 28, alignItems: "center", backgroundColor: "#ffffff" },
  title: { color: '#0d9488', fontWeight: '700', fontSize: 30, marginBottom: 20 },
  image: { width: 320, height: 320, borderRadius: 50, backgroundColor: '#fff'},
});

export default Correlatividades;
