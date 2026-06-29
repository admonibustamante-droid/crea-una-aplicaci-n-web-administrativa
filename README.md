# Tortas No Sé | Tarjeta de fidelidad digital

Aplicación web responsive para registrar clientes, generar tarjeta digital con QR, acumular 8 sellos y canjear 1 torta gratis.

## Stack

- Next.js App Router
- React
- Tailwind CSS
- Supabase
- QR dinámico por cliente

## Rutas

- `/` Inicio con accesos rápidos
- `/registro` Registro de clientes
- `/cliente/[id]` Tarjeta digital del cliente, por ejemplo `/cliente/TNS-000001`
- `/admin` Panel administrador con contraseña simple

## Instalación

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abre `http://localhost:3000`.

## Variables de entorno

```bash
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key
SUPABASE_SERVICE_ROLE_KEY=tu_service_role_key
ADMIN_PASSWORD=cambia-esta-contrasena
NEXT_PUBLIC_SITE_URL=https://dominio.com
```

Notas:

- `NEXT_PUBLIC_SITE_URL` define el destino del QR. En producción debe ser tu dominio real.
- `SUPABASE_SERVICE_ROLE_KEY` solo se usa en servidor. No lo expongas en clientes públicos.
- `ADMIN_PASSWORD` es el login simple del panel `/admin`.

## Supabase

1. Crea un proyecto en Supabase.
2. Abre el SQL Editor.
3. Ejecuta el contenido de `supabase/schema.sql`.
4. Copia las variables del proyecto a `.env.local`.

El folio `TNS-000001`, `TNS-000002`, etc. se genera con una secuencia y trigger en la base de datos.

## Lógica de sellos

- Cada compra suma 1 sello.
- Al llegar a 8 sellos, `rewards_available` queda en `1`.
- Al canjear, los sellos vuelven a `0`, `rewards_available` vuelve a `0` y se registra `reward_redeemed` en `transactions`.
- También se registran `stamp_added` y `stamp_removed`.

## WhatsApp

El botón de pedidos apunta a:

```text
https://wa.me/529996441712
```

## Despliegue

En Vercel:

1. Sube el repositorio.
2. Configura las variables de entorno.
3. Despliega.
4. Actualiza `NEXT_PUBLIC_SITE_URL` con el dominio final.
