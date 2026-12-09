# Organización de recursos visuales

Este documento define una estructura sencilla para añadir fotografías a ActivaFit durante la implementación de cada sección. No incluye ni crea imágenes.

## Estructura actual de `assets/`

Se revisaron estas carpetas:

- `assets/images/`: existe y está vacía.
- `assets/icons/`: existe y está vacía.
- `assets/logo/`: existe y contiene recursos de logotipo.

Se propone conservar la estructura existente y colocar las futuras fotografías directamente en `assets/images/`:

```text
assets/
├── images/
│   ├── hero-principal.webp
│   ├── coleccion-masculina.webp
│   ├── camiseta-pulse.webp
│   └── presentacion-marca.webp
├── icons/
└── logo/
```

Los nombres del ejemplo son orientativos. Se incorporarán archivos únicamente cuando la sección correspondiente esté construida y se conozcan sus necesidades reales. Una carpeta plana es suficiente para el alcance actual; si el volumen de recursos crece, la organización podrá revisarse más adelante.

## Convenciones de nombres

- Escribir los nombres en minúsculas.
- Separar palabras con guiones.
- Usar nombres breves y descriptivos, relacionados con la sección o el contenido.
- Usar la extensión que corresponda al formato real del archivo; por ejemplo, `.webp` para WebP y `.jpg` para JPG.
- Evitar nombres genéricos como `imagen1` o extensiones que no coincidan con el formato.

Ejemplos: `hero-principal.webp`, `coleccion-masculina.webp`, `camiseta-pulse.webp` y `presentacion-marca.webp`.

## Recomendaciones técnicas

- Preferir WebP y usar JPG como alternativa cuando convenga.
- Optimizar el peso para reducir tiempos de carga, conservando calidad suficiente para reconocer claramente la prenda o escena.
- Preparar o servir imágenes responsivas cuando los distintos tamaños de pantalla lo requieran.
- Añadir texto alternativo descriptivo en HTML para imágenes informativas. Para imágenes decorativas que no aporten información, utilizar texto alternativo vacío.
- Seleccionar y tratar las imágenes de acuerdo con la identidad aprobada en `docs/guia-visual.md`, incluidos los tipos de fotografía y criterios de color establecidos allí.

## Procedimiento para incorporar fotografías

1. Construir la sección y determinar qué imagen necesita, su encuadre y orientación.
2. Seleccionar una fotografía adecuada y comprobar que su uso esté autorizado para el proyecto.
3. Optimizarla y guardarla en `assets/images/` con un nombre descriptivo y la extensión real.
4. Añadirla a la página con texto alternativo apropiado y, cuando haga falta, una opción responsiva.
5. Revisar que se vea correctamente en pantallas móviles y de escritorio y que mantenga coherencia con la guía visual.

La selección y descarga se harán más adelante, de acuerdo con las necesidades reales de cada sección.
