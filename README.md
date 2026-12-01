# TripWise - E-commerce de Viajes (React + Firebase)

Aplicación web de comercio electrónico desarrollada con React y Vite para la reserva y compra de vuelos, paquetes turísticos, alojamientos y excursiones.

## Tecnologías utilizadas

- **React 19** + **Vite**
- **React Router DOM** (navegación SPA, filtros por categoría, vista de detalle y rutas protegidas)
- **Firebase Authentication** (registro e inicio de sesión con correo electrónico y contraseña)
- **Cloud Firestore** (persistencia del catálogo de productos y registro de órdenes de compra)
- **Context API** (`AuthContext` para gestión de sesión y `CartContext` para el carrito de compras)

## Funcionalidades principales

- **Catálogo dinámico desde Firestore:** Listado general de productos y filtrado por categorías (`vuelos`, `paquetes`, `alojamientos`, `excursiones`).
- **Detalle de producto:** Vista individual (`/item/:itemId`) con control de stock y selector de cantidad (`ItemCount`).
- **Carrito persistente en sesión:** Agregado, eliminación de ítems, vaciado y cálculo automático de subtotales y total.
- **Autenticación y Checkout protegido:** Registro e inicio de sesión mediante Firebase Auth. El acceso a `/checkout` está protegido mediante `ProtectedRoute` y requiere usuario autenticado y carrito con productos.
- **Generación de órdenes:** Creación de documentos en la colección `orders` de Firestore con datos del comprador (`uid`, `email`, `name`, `phone`), ítems seleccionados, total y `serverTimestamp()`, devolviendo el ID único de la orden.

## Estructura de Cloud Firestore

- **`products`**: Colección con el catálogo de servicios turísticos (`name`, `description`, `price`, `category`, `img`, `stock`).
- **`orders`**: Colección generada al confirmar una reserva desde `/checkout` (`buyer`, `items`, `total`, `createdAt`).

## Configuración e instalación local

1. Clonar el repositorio:
   ```bash
   git clone [https://github.com/CriminalMambos/tripwise-react.git](https://github.com/CriminalMambos/tripwise-react.git)
   cd tripwise-react