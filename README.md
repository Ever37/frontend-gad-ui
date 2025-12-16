# 💻 Frontend - Dashboard GAD

Interfaz de usuario moderna construida con Next.js para el sistema de Generación Aumentada de Descripciones. Permite a los usuarios subir catálogos de productos, visualizar el progreso de la generación y descargar los resultados enriquecidos.

## 📋 Requisitos Previos

1.  **Node.js 18+** instalado.
2.  El **Backend Python** debe estar corriendo en `http://localhost:8000` para que la aplicación funcione correctamente.

## 🚀 Instalación

1.  **Navegar a la carpeta del proyecto**:

    ```bash
    cd frontend-gad
    ```

2.  **Instalar dependencias**:
    ```bash
    npm install
    # o si usas yarn
    yarn install
    ```

## 🛠️ Ejecución

1.  Inicia el servidor de desarrollo:

    ```bash
    npm run dev
    ```

2.  Abre tu navegador en: `http://localhost:3000`

## ⚙️ Configuración

Si necesitas cambiar la URL del backend (por defecto `localhost:8000`), busca el archivo de configuración o la llamada a la API (usualmente en `src/app/page.js` o `src/services/api.js`) y actualiza la ruta `fetch`.

## 🌟 Funcionalidades

- **Carga de Archivos:** Drag & drop para archivos CSV/Excel.
- **Visualización en Tiempo Real:** Tabla interactiva para ver los productos procesados.
- **Exportación:** Botón para descargar los resultados finales.

## 📦 Scripts Disponibles

- `npm run dev`: Modo desarrollo.
- `npm run build`: Compila la aplicación para producción.
- `npm start`: Inicia la versión compilada.
