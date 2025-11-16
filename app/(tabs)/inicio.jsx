import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Inicio() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const normalizeUrl = (url) => {
    if (!url) return null;
    if (url.startsWith("//")) return `https:${url}`;
    if (url.startsWith("http://")) return url.replace("http://", "https://");
    return url;
  };

  useEffect(() => {
    fetch("https://practicasepet12.pythonanywhere.com/posts")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then(async (data) => {
        // Para cada post, trae el detalle desde /posts/:id y extrae media del contenido
        const postsWithMedia = await Promise.all(
          data.map(async (post) => {
            try {
              const resDet = await fetch(`https://practicasepet12.pythonanywhere.com/posts/${post.id}`);
              if (!resDet.ok) throw new Error(`Detail HTTP ${resDet.status}`);
              const detalle = await resDet.json();
              const matchImg = detalle.contenido?.match(/<img[^>]*src=["']([^"']+)["']/i);
              const imgUrl = matchImg ? normalizeUrl(matchImg[1]) : null;
              const matchVideo = detalle.contenido?.match(/contentid=["']([^"']+)["']/i);
              const videoId = matchVideo ? matchVideo[1] : null;
              return { ...post, imgUrl, videoId };
            } catch (e) {
              return { ...post, imgUrl: null, videoId: null };
            }
          })
        );
        setPosts(postsWithMedia);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error loading posts:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#118799" />
        <Text style={styles.loadingText}>Cargando...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.postsContainer}>
      {posts.map((post) => (
        <TouchableOpacity
          key={post.id}
          style={styles.postCard}
          onPress={() => router.push({ pathname: "/post-detalle", params: { id: String(post.id) } })}
        >
          {post.imgUrl && (
            <Image
              source={{ uri: post.imgUrl }}
              style={styles.postImage}
              resizeMode="cover"
            />
          )}
          {post.videoId && (
            <View style={styles.videoContainer}>
              <Text style={styles.videoText}>Video disponible</Text>
            </View>
          )}
          <Text style={styles.postTitle}>{post.titulo}</Text>
          <Text style={styles.postContent}>{post.contenido.replace(/<[^>]+>/g, " ").slice(0, 120)}...</Text>
          <Text style={styles.postDate}>Fecha: {post.fecha}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: { flex: 1, alignItems: "center", justifyContent: "center" },
  loadingText: { marginTop: 8, color: "#555" },
  postsContainer: { padding: 16, gap: 16, backgroundColor: '#f3f4f6', paddingTop: 12, minHeight: '100%' },
  postCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
    elevation: 2,
  },
  postImage: { width: "100%", height: 180, borderRadius: 8, marginBottom: 8 },
  videoContainer: {
    backgroundColor: "#000",
    borderRadius: 8,
    height: 56,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  videoText: { color: "#fff" },
  postTitle: { textAlign: 'center', fontSize: 14, fontWeight: "600", color: "#118799", marginBottom: 8, textTransform: 'capitalize' },
  postContent: { fontSize: 14, color: "#333" },
  postDate: { fontSize: 12, color: "#666", marginTop: 8 },
});

