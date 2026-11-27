# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Compradores de autos de Córdoba que llegan por varias vías a la vez: desde el celular por Instagram, Facebook o un link de WhatsApp, por el link de catálogo que les pasa un vendedor de Tutu, y buscando en Google desde el celular o la compu. Quieren ver qué hay, filtrar por marca, año y km, y consultar.

## Product Purpose
Tutu Market es la web pública con todos los autos del stock de Ruthina (la herramienta interna de ventas de Tutu Automotores). Muestra el auto sin precio y lleva a la consulta por WhatsApp, donde el vendedor da precio, financiación y permuta. Éxito = consultas por WhatsApp con el auto identificado (ref #id).

## Positioning
Stock vivo de una concesionaria real (Polo 52, Autopista Córdoba–Rosario) en formato de clasificados, sin precios publicados: el precio y la financiación se hablan con una persona.

## Operating Context
- El stock sale en vivo de `/api/market/autos` (Railway, servicio compara-conejo). Incluye los autos propios y los que carga el bot de grupos de reventa; se muestran todos por igual.
- Fotos: muchos autos no tienen. Se cargan por links (Drive) en `?admin`.
- Referencia de estructura elegida por el usuario: deruedas.com.ar (clasificados de autos de Córdoba).

## Capabilities and Constraints
- Nunca mostrar precio, teléfono, origen, notas ni ubicación de un auto.
- Sin foto real: imagen genérica con el aviso "Imagen ilustrativa — no son fotos reales de la unidad".
- Contacto: WhatsApp +54 9 351 517-1111.
- Archivo HTML único servido por Express (`public/market.html`), también usable en GitHub Pages.

## Brand Commitments
Tiene que verse como Tutu Automotores pero más moderno: logo de tutuautomotores.com (https://tutuautomotores.com/wp-content/uploads/2025/08/logo.svg), azul #003685 y verde #82B735 de la marca. Lema: «Vendemos distinto, vivimos mejor».

## Evidence on Hand
- Calificación 4,8 en Google y una sola sucursal, en Polo 52 (Autopista Córdoba–Rosario), confirmado por Abel. La descripción de tutuautomotores.com (4.9, cuatro sucursales, taller) está desactualizada: no usarla.
- No hay testimonios ni cifras de ventas cargadas para usar: no inventarlas.

## Product Principles
- El auto es el protagonista; la interfaz se corre.
- Encontrar rápido en el celular: búsqueda y filtros al alcance del pulgar.
- Honestidad: lo que no es foto real se dice.
- Cada pantalla termina en una consulta por WhatsApp.
