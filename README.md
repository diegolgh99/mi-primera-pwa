# Mis Tareas — Mi primera PWA

**Mis Tareas** es una lista de tareas sencilla hecha como **PWA** (*Progressive Web App*, aplicación web progresiva). Es una página web normal que puedes **instalar** en tu computador o celular como si fuera una app, y que **funciona sin internet** una vez que la has abierto por primera vez.

Con ella puedes:

- Escribir una tarea y agregarla a la lista.
- Marcar una tarea como **completada** tocando su texto (queda tachada y en gris); si la tocas otra vez, se desmarca.
- Ver cuántas tareas llevas completadas con el contador de arriba (por ejemplo, *"2 de 5 completadas"*).
- Borrar las tareas que ya no necesites.
- Ver si estás **en línea** o **sin conexión** (en ese caso, la app sigue funcionando desde la caché).

## 🌐 App publicada

Puedes usarla aquí: **https://diegolgh99.github.io/mi-primera-pwa/**

## 📁 Qué hace cada archivo

| Archivo / carpeta | Para qué sirve |
|---|---|
| `index.html` | Es la app completa: contiene la estructura de la página (HTML), los estilos (CSS) y la lógica (JavaScript) para agregar, mostrar, completar y borrar tareas, y para el contador de completadas. También enlaza el `manifest.json`, muestra el estado de conexión y **registra el service worker**. |
| `manifest.json` | La "ficha de identidad" de la app. Le dice al navegador su nombre (*Mis Tareas*), nombre corto (*Tareas*), colores, íconos y que se abra en modo `standalone` (en su propia ventana, sin la barra del navegador). Gracias a este archivo la app se puede **instalar**. |
| `sw.js` | El **service worker**: un script que corre en segundo plano. Al instalarse guarda en la caché los archivos de la app; al activarse borra cachés viejas; y cada vez que la app pide un archivo, lo entrega primero desde la caché (estrategia *"primero la caché"*). Por eso la app **funciona sin internet**. |
| `icons/` | Carpeta con los íconos de la app: `icon-192.png` (192×192 px) e `icon-512.png` (512×512 px). Se usan en la pantalla de inicio, el escritorio y la pantalla de carga. |

> 💡 **Consejo:** cada vez que cambies archivos de la app, sube la versión de la caché en `sw.js` (por ejemplo, de `mis-tareas-v1` a `mis-tareas-v2`). Así el navegador descarga la versión nueva en lugar de seguir usando la guardada.

## 💾 Dónde se guardan las tareas

Las tareas se guardan en el **`localStorage`** del navegador, bajo la clave `tareas`, como una lista en formato JSON. Cada tarea es un objeto con su texto y si está completada:

```json
[
  { "texto": "Comprar pan", "completada": false },
  { "texto": "Estudiar", "completada": true }
]
```

Las versiones anteriores de la app guardaban solo los textos (`["Comprar pan", "Estudiar"]`). Si la app encuentra tareas en ese formato viejo, las convierte solas al formato nuevo (sin completar) y no se pierde ninguna.

Esto significa que **no hay servidor ni base de datos**: todo queda guardado solo en tu dispositivo.

### Limitaciones de `localStorage`

- **Solo en ese dispositivo y ese navegador.** Las tareas que guardes en el PC no aparecen en el celular (ni en otro navegador del mismo PC). No hay sincronización.
- **Se pueden perder.** Si borras los datos de navegación / el historial del sitio, desinstalas la app o usas una ventana de incógnito, las tareas desaparecen.
- **Sin copia de seguridad.** No hay forma automática de respaldarlas o recuperarlas.
- **Espacio limitado.** Los navegadores suelen permitir unos 5 MB por sitio; es más que suficiente para tareas de texto, pero no para archivos grandes.
- **No es privado ni seguro.** Cualquier persona con acceso al dispositivo (o cualquier script que corra en la página) puede leer los datos. No guardes contraseñas ni información sensible.
- **Solo texto.** `localStorage` guarda cadenas de texto; por eso las tareas se convierten a JSON antes de guardarlas.

## 📲 Cómo instalarla

Primero abre el enlace **https://diegolgh99.github.io/mi-primera-pwa/** con conexión a internet.

### En PC (Chrome o Edge)

1. Abre la app en el navegador.
2. En la barra de direcciones, a la derecha, haz clic en el ícono de **instalar** (un monitor con una flecha o un signo `+`).
   - También puedes ir al menú **⋮** → **Transmitir, guardar y compartir** → **Instalar página como app** (Chrome) o menú **…** → **Aplicaciones** → **Instalar este sitio como una aplicación** (Edge).
3. Confirma con **Instalar**.
4. La app se abrirá en su propia ventana y tendrá acceso directo en el menú Inicio / escritorio.

### En Android (Chrome)

1. Abre la app en Chrome.
2. Toca el menú **⋮** (arriba a la derecha).
3. Elige **Instalar aplicación** o **Agregar a la pantalla principal**.
4. Confirma con **Instalar**.
5. El ícono de *Tareas* aparecerá en tu pantalla de inicio. Ábrelo y funcionará incluso en modo avión ✈️.

## 🛠️ Tecnologías

- HTML, CSS y JavaScript puros (sin frameworks).
- Web App Manifest.
- Service Worker + Cache API.
- `localStorage`.
- Publicada con GitHub Pages.
