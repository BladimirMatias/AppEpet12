# 🏫 Blog E.P.E.T. N° 12 — App móvil (Expo + React Native)

Aplicación móvil para la E.P.E.T. N° 12. Centraliza novedades, horarios, normativas y comunicaciones institucionales con navegación nativa y diseño optimizado para teléfonos.

---

## 🚀 Stack técnico

- Expo + React Native: runtime y UI nativa.
- Expo Router: enrutamiento por archivos (`app/`) con `Redirect`, grupos y `_layout`.
- Expo Web Browser + Linking: apertura de videos y enlaces externos (Blogger, Drive).
- StyleSheet + SafeArea: estilos convertidos desde CSS a estilos nativos.
- EAS Build: generación de APK/AAB para distribución.

---

## 🖼️ Contenido y medios

- Inicio obtiene lista de posts y, cuando hace falta, datos de detalle para normalizar imágenes y videos.
- Detalle (`post-detalle.jsx`):
   - Limpieza de HTML (elimina tags, decodifica entidades como `&nbsp;`).
   - Manejo de imagen principal (`resizeMode: contain`).
   - Botón “Ver video” abre en navegador.

---

## 🛠️ Desarrollo local

1) Instalar dependencias

```powershell
npm install
```

2) Ejecutar en modo desarrollo

```powershell
npx expo start
```

3) Vista previa “producción” (sin dev tools y minificada)

```powershell
npx expo start --no-dev --minify
```

---

## 📦 Builds (APK/AAB) con EAS

1) Configurar EAS

```powershell
npm i -g eas-cli
eas login
eas build:configure
```

2) APK de prueba (instalable en dispositivo)

```powershell
eas build -p android --profile preview
```

3) Producción (AAB para Play Store)

```powershell
eas build -p android --profile production
```

4) Envío a Play Console (opcional)

```powershell
eas submit -p android
```

---

## 🧰 Troubleshooting

- Imagen no se ve: preferir tamaños fijos o calcular ancho de pantalla; usar `resizeMode: 'contain'`.
- Texto con `&nbsp;` u otros: ya se decodifica en `post-detalle.jsx`; replicar si se necesita en otras vistas.
- Pantalla en blanco: verificar `app/index.jsx` y `_layout.jsx` del grupo `(tabs)`.
- `expo-doctor` para diagnóstico general.

---

## 📄 Licencia

Proyecto interno de la E.P.E.T. N° 12.
Programador: Bladimir Matias Parra
