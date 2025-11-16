import { useLocalSearchParams, useRouter } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

// Decodifica entidades HTML comunes (incluye acentos en español) y numéricas &#...; y &#x...;
function decodeHtmlEntities(str) {
  if (!str) return "";
  const named = {
    nbsp: " ", amp: "&", lt: "<", gt: ">", quot: '"', apos: "'",
    aacute: "á", eacute: "é", iacute: "í", oacute: "ó", uacute: "ú",
    Aacute: "Á", Eacute: "É", Iacute: "Í", Oacute: "Ó", Uacute: "Ú",
    ntilde: "ñ", Ntilde: "Ñ",
    uuml: "ü", Uuml: "Ü", auml: "ä", Auml: "Ä", euml: "ë", Euml: "Ë", iuml: "ï", Iuml: "Ï", ouml: "ö", Ouml: "Ö",
    ccedil: "ç", Ccedil: "Ç",
    ordm: "º", ordf: "ª"
  };
  return str
    // Primero reemplazamos las entidades numéricas
    .replace(/&#(x?[0-9a-fA-F]+);/g, (_, code) => {
      try {
        const value = code[0].toLowerCase() === 'x' ? parseInt(code.slice(1), 16) : parseInt(code, 10);
        if (!isFinite(value)) return "";
        return String.fromCharCode(value);
      } catch {
        return "";
      }
    })
    // Luego las entidades con nombre
    .replace(/&([a-zA-Z]+);/g, (m, name) => (name in named ? named[name] : m))
    // Normaliza NBSP residuales a espacio
    .replace(/\u00A0/g, " ");
}

export default function PostDetalle() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageUrl, setImageUrl] = useState(null);
  const [videoId, setVideoId] = useState(null);

  useEffect(() => {
    if (!id) return;
    fetch(`https://practicasepet12.pythonanywhere.com/posts/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Error al obtener el post");
        return res.json();
      })
      .then((data) => {
        setPost(data);

        const matchImg = data.contenido.match(/<img[^>]+src="([^"]+)"/);
        if (matchImg) setImageUrl(matchImg[1]);

        const matchVideo = data.contenido.match(/contentid="([^"]+)"/);
        if (matchVideo) setVideoId(matchVideo[1]);

        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const cleanText = useMemo(() => {
    if (!post?.contenido) return "";
    const decoded = decodeHtmlEntities(post.contenido)
      // Quita caracteres de espacio no separables explícitos
      .replace(/[\u00A0\u2000-\u200B\u202F\u205F\u3000]/g, " ");

    return decoded
      // Quita imágenes y objetos incrustados
      .replace(/<img[^>]*>/gi, " ")
      .replace(/<object[^>]*><\/object>/gi, " ")
      // Quita cualquier etiqueta HTML restante
      .replace(/<[^>]+>/g, " ")
      // Normaliza entidades residuales como &nbsp sin ;
      .replace(/&nbsp\b/gi, " ")
      // Colapsa espacios múltiples y saltos
      .replace(/\s+/g, " ")
      .trim();
  }, [post]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
        <Text style={{ marginTop: 8 }}>Cargando...</Text>
      </View>
    );
  }
  if (!post) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Post no encontrado</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
        <Text style={styles.backText}>← Volver</Text>
      </TouchableOpacity>

      <Text style={styles.title}>{post.titulo}</Text>
      <Text style={styles.date}>Publicado el {post.fecha}</Text>

      <View style={styles.card}>
        {imageUrl && (
          <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="contain" />
        )}

        {videoId && (
          <TouchableOpacity
            style={styles.videoBtn}
            onPress={async () => {
              const url = `https://www.blogger.com/video.g?contentId=${videoId}`;
              try {
                await WebBrowser.openBrowserAsync(url);
              } catch {
                Linking.openURL(url);
              }
            }}
          >
            <Text style={styles.videoBtnText}>Ver video</Text>
          </TouchableOpacity>
        )}

        {!!cleanText && <Text style={styles.content}>{cleanText}</Text>}
        <Text style={styles.author}>Por: {post.autor}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { minHeight: '100%', padding: 24, backgroundColor: "#f3f4f6", alignItems: 'center', gap: 8 },
  loadingContainer: { flex: 1, alignItems: "center", justifyContent: "center" },
  backBtn: { alignSelf: "flex-start", backgroundColor: '#118799', borderRadius: 8, paddingVertical: 8, paddingHorizontal: 16, shadowColor: '#000', shadowOpacity: 0.2, shadowOffset: {width:0, height:1}, shadowRadius: 3 },
  backText: { color: "#fff", fontSize: 14 },
  title: { color: '#0d9488', fontWeight: '700', fontSize: 28, marginBottom: 12, marginTop: 18, textAlign: 'center', textTransform: 'uppercase', letterSpacing: 0 },
  date: { fontSize: 12, color: '#6b7280', marginBottom: 18, textAlign: 'center' },
  card: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, shadowColor: '#000', shadowOpacity: 0.08, shadowOffset: {width:0,height:4}, shadowRadius: 10, overflow: 'hidden', maxWidth: 900, width: '100%' },
  image: { width: "100%", height: 260, backgroundColor: '#f9fafb' },
  videoBtn: { backgroundColor: "#111", paddingVertical: 12, borderRadius: 8, alignItems: "center", margin: 12, },
  videoBtnText: { color: "#fff", fontWeight: "600" },
  content: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    lineHeight: 22,
    fontSize: 17,
    color: "#1f2937",
    textAlign: 'left',
    letterSpacing: -0.1,
  },
  author: { color: "#6b7280", fontSize: 14, marginTop: 10, textAlign: 'right', paddingHorizontal: 16, paddingBottom: 12 },
});
