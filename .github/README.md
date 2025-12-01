# Segunda Vida - E-commerce de Moda Circular ❀

Plataforma de comercio electrónico dedicada a la venta de ropa de segunda mano, promoviendo la moda circular y sostenible.

## 🚀 Demo en Vivo
El proyecto está desplegado en Cloudflare Pages.
URL: [Insertar URL de Cloudflare aquí]

## 🛠 Tecnologías Utilizadas

Este proyecto es una **Single Page Application (SPA)** construida con tecnologías modernas:

*   **Frontend:** React 18 + TypeScript
*   **Build Tool:** Vite
*   **Estilos:** Tailwind CSS
*   **Iconos:** Lucide React
*   **Enrutamiento:** React Router DOM

## ⚠️ Nota sobre la Arquitectura (Simulación de Backend)

**Importante:** Actualmente, esta aplicación utiliza una arquitectura **Serverless/Local**.
No cuenta con una base de datos en la nube (como SQL o MongoDB). En su lugar, utiliza **`localStorage`** del navegador para simular la persistencia de datos.

*   **Comportamiento:** Los productos creados, carritos de compra y pedidos se guardan únicamente en el dispositivo del usuario actual.
*   **Limitación:** Los datos no se sincronizan entre diferentes dispositivos. Lo que ve el administrador en su PC no se refleja en tiempo real en la PC del cliente.
*   **Siguientes Pasos:** Para un entorno de producción real, se recomienda integrar servicios como Firebase, Supabase o un backend Node.js.

## 🔐 Acceso Administrativo

Para acceder al panel de control y gestionar el inventario (local):

1.  Ir a `/html/login`
2.  Seleccionar pestaña **Administrador**
3.  Credenciales por defecto:
    *   **Usuario:** `user`
    *   **Contraseña:** `user`

## 💻 Instalación y Desarrollo Local

Si deseas ejecutar este proyecto en tu máquina local:

1.  **Clonar el repositorio:**
    ```bash
    git clone <url-del-repositorio>
    cd segunda-vida
    ```

2.  **Instalar dependencias:**
    ```bash
    npm install
    ```

3.  **Iniciar servidor de desarrollo:**
    ```bash
    npm run dev
    ```

4.  **Construir para producción:**
    ```bash
    npm run build
    ```
    Esto generará una carpeta `dist` lista para subir a cualquier hosting estático.

## 📂 Estructura del Proyecto

*   `/components`: Componentes reutilizables (Navbar, ProductCard, etc.)
*   `/pages`: Vistas principales (Home, Catalog, Cart, Admin, etc.)
*   `/services`: Lógica de almacenamiento (`storage.ts`) y tipos.
*   `/types`: Definiciones de TypeScript.

---
© 2023 Segunda Vida. Desarrollado con ❤️ y React.