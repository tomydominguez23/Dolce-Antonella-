# Dolce Antonella — Tema Shopify (moda infantil)

Tienda de **ropa y accesorios para bebés y niños de recién nacido (RN) a 8 años**.


Tema Online Store 2.0 para tienda de dulces artesanales. Todo el código está en la carpeta `theme/`.

## Cómo subirlo a Shopify

### Opción 1: Subir ZIP (recomendada)

1. En tu Mac/PC, comprime **el contenido** de la carpeta `theme/` (debe quedar `assets/`, `config/`, `layout/`, etc. en la raíz del ZIP, no una carpeta `theme` dentro).
2. En el admin de Shopify: **Tienda online → Temas → Agregar tema → Subir archivo ZIP**.
3. Publica el tema cuando esté listo.

Desde este repo puedes generar el ZIP así:

```bash
cd theme && zip -r ../dolce-antonella-theme.zip . -x "*.DS_Store"
```

### Opción 2: Shopify CLI (desarrollo)

```bash
npm install -g @shopify/cli @shopify/theme
cd theme
shopify theme push --store TU-TIENDA.myshopify.com
```

## Configuración después de instalar

1. **Menús**: Configuración → Navegación → crea `main-menu` y `footer` (o asígnalos en la personalización del tema).
2. **Página de inicio**: Personalizar tema → asigna una colección en “Colección destacada”.
3. **Logo e imágenes**: Cabecera, pie y banner principal desde el editor visual.
4. **Idioma**: El tema incluye `locales/es.json` — en Shopify activa español en Configuración → Idiomas.

## Estructura

| Carpeta | Contenido |
|---------|-----------|
| `layout/` | Plantilla base |
| `sections/` | Bloques editables (hero, productos, newsletter…) |
| `snippets/` | Componentes reutilizables (tarjeta producto, carrito lateral) |
| `templates/` | Páginas (inicio, producto, colección, carrito) |
| `assets/` | CSS y JavaScript |
| `config/` | Colores, tipografías y ajustes del tema |

## Personalización de colores

En **Personalizar tema → Configuración del tema** puedes cambiar fondo, primario (#8B4A3A), acento dorado y tipografías sin tocar código.

## Colecciones recomendadas en Shopify

Crea colecciones para cada tramo de edad y asígnalas en **Comprar por edad**:

- Recién nacido (RN)
- Bebé (0–12 meses)
- Niño pequeño (1–3 años)
- Niño (4–8 años)
- Accesorios (gorros, mantas, calcetines, etc.)

En cada producto usa variantes de **Talla** para que se muestren en la ficha y en las tarjetas.
