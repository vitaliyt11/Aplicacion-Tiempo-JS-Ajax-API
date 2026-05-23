# 🌤️ Tomorrow.io Weather Dashboard

Aplicación web interactiva que permite buscar ciudades en todo el mundo y consultar tanto el tiempo actual como la previsión meteorológica detallada, utilizando un mapeo visual de iconos dinámicos.

Este proyecto demuestra el uso de programación asíncrona (AJAX) en JavaScript, integrando múltiples APIs REST mediante diferentes librerías y consumiendo archivos JSON locales.

## 🚀 Características

- **Búsqueda Inteligente de Ciudades:** Utiliza la API de *GeoDB Cities* para autocompletar y buscar localidades, mostrando detalles como país, región y población.
- **Tiempo en Tiempo Real:** Muestra la temperatura actual, intensidad de lluvia y humedad, con iconos descriptivos.
- **Previsión Meteorológica:** Proporciona el pronóstico inicial y final del día mediante un desglose por horas.
- **Mapeo de Climas:** Carga asíncrona de un archivo `JSON` local para relacionar los códigos numéricos devueltos por la API de clima con sus respectivos iconos de día y de noche.
- **Carga Asíncrona (Loaders):** Implementación de feedback visual (`ajax-loader.gif`) para mejorar la experiencia de usuario mientras se obtienen los datos.

## 🛠️ Tecnologías utilizadas

- **HTML5 & CSS3**
- **JavaScript (ES6)**
- **jQuery** (Manejo del DOM y peticiones `.ajax()` / `.getJSON()`)
- **Fetch API** (Para la consulta de ciudades en GeoDB)
- **Axios** (Para la previsión meteorológica extendida)
- **Tomorrow.io API** (Datos meteorológicos)
- **GeoDB Cities API** (Geolocalización)

## ⚙️ Configuración y Ejecución

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/nombre-del-repo.git
```

### 2. Configurar la API Key (Opcional pero recomendado)
El código fuente incluye una clave de la API de *Tomorrow.io* por motivos de prueba. Si planeas utilizarlo de forma intensiva, debes generar la tuya propia:
1. Crea una cuenta gratuita en Tomorrow.io.
2. Edita el archivo `assets/script/script.js`.
3. Reemplaza el valor de la constante `KEYTOMORROW` por tu nueva clave.

### 3. Abrir la aplicación (⚠️ Importante)
Debido a que el proyecto carga el archivo local `weatherCode.json` usando peticiones AJAX, **no debes abrir el archivo `index.html` directamente haciendo doble clic (protocolo `file://`)**, ya que el navegador bloqueará la petición por políticas de seguridad (CORS).

Para ejecutarlo correctamente, sírvelo a través de un servidor local:
- **En VSCode:** Instala la extensión **Live Server** y haz clic en "Go Live" sobre el archivo `index.html`.
- **Con Python:** Si tienes Python instalado, abre la terminal en la carpeta del proyecto y ejecuta: `python -m http.server` (y entra en `http://localhost:8000`).
- **Con Node.js:** Puedes usar el paquete `http-server`.

Una vez en el navegador, escribe el nombre de una ciudad, haz clic en "Buscar localizacion", selecciona una opción de la lista y utiliza los botones de consulta del tiempo.

## ✒️ Autor

* **Vitaliy Tserkovnyuk Velichko** - *Desarrollo del proyecto*