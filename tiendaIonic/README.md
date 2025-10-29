# TiendaIonic (Scaffold)

Este repositorio contiene un **scaffold** de un proyecto Ionic + Angular usando **standalone components**.
Incluye las vistas solicitadas:
- Login
- Registro
- Productos (consume https://fakestoreapi.com/products)
- Carrito (usa localStorage)
- Perfil

**IMPORTANTE**: Este zip contiene los archivos fuente y la estructura del proyecto. Para ejecutar en tu máquina:
1. Asegúrate de tener Node.js (>=18), npm, Angular CLI y Ionic CLI instalados.
2. Ejecuta `npm install` en la carpeta del proyecto.
3. Luego `ionic serve` o `npm start`.

Si encuentras errores de dependencias, actualiza las versiones en package.json y corre `npm install` nuevamente.

--- 
Archivos principales en `src/`:
- main.ts
- app/app.component.ts
- app/app.routes.ts
- app/services/auth.service.ts
- app/services/cart.service.ts
- pages/login/login.page.ts
- pages/register/register.page.ts
- pages/products/products.page.ts
- pages/cart/cart.page.ts
- pages/profile/profile.page.ts

