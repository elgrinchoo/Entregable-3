# Series React

Frontend React para el CRUD de series de `entregable-2`.

## Arrancar

1. Asegurate de que la API esté ejecutándose en `http://localhost:3000`.
2. Configurá `VITE_API_URL=http://localhost:3000/api` en `.env`.
3. Instalá dependencias y arrancá Vite:

   ```bash
   npm install
   npm run dev
   ```

Vite usa `http://localhost:5173`, que es el origen permitido por la API.

## Funciones

- Lista, búsqueda, detalle y favoritos locales.
- Registro e inicio de sesión con la API.
- Crear, editar y eliminar series con JWT.

Las cuentas de la API viven en memoria; si se reinicia el backend, hay que registrarse otra vez.
