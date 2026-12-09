# Inventario de imágenes de ActivaFit

Este inventario define las fotografías previstas para la landing page. Las imágenes aún no se han descargado ni seleccionado. La guía visual aprobada es la referencia estética para su búsqueda.

## 1. Criterios generales

- Mantener una proporción aproximada de **70% Studio y 30% Lifestyle**. En este inventario inicial, seis imágenes son Studio y tres Lifestyle, una aproximación cercana para nueve recursos.
- Procurar una representación equilibrada de modelos masculinos y femeninos en el conjunto de imágenes.
- Seguir la estética **Urban Performance + Minimalista Premium + Sport Tech**.
- En fotografías Studio, preferir fondos oscuros o grises, iluminación clara y pequeños acentos azules.
- Mantener las prendas claramente visibles y evitar fondos que compitan con el producto.
- Conservar coherencia de iluminación, encuadre, tratamiento y tono entre todas las imágenes.
- Respetar el uso por sección definido en la guía visual: Hero y presentación de marca Lifestyle; productos Studio; colecciones con combinación de ambos tipos.

## 2. Inventario de imágenes

Las relaciones de aspecto indicadas son orientativas. La composición final y el recorte dependerán del diseño adaptable de cada sección.

| ID | Nombre de archivo propuesto | Sección | Tipo | Contenido esperado | Orientación y relación recomendadas | Encuadre y composición | Observaciones de coherencia |
|---|---|---|---|---|---|---|---|
| IMG-01 | `hero-lifestyle-urbano.jpg` | Hero | Lifestyle | Modelo en contexto deportivo urbano, en movimiento y con ropa deportiva visible. | Horizontal; panorámica aproximada 16:9 o más amplia si el diseño lo requiere. | Plano medio o amplio, modelo desplazado hacia un lado para dejar espacio visual para el texto. | Usar luz y tratamiento coherentes con la paleta oscura; cuidar legibilidad del texto sobre la foto. |
| IMG-02 | `coleccion-lifestyle-hombre.jpg` | Colecciones | Lifestyle | Fotografía deportiva con representación masculina en contexto de actividad o uso urbano. | Vertical; aproximada 4:5. | Plano medio o de cuerpo entero; sujeto y prenda claramente reconocibles. | Mantener un ambiente urbano sobrio, sin marcas de terceros protagonistas. |
| IMG-03 | `coleccion-studio-mujer.jpg` | Colecciones | Studio | Fotografía deportiva con representación femenina y prendas claramente visibles. | Vertical; aproximada 4:5. | Plano medio o de cuerpo entero sobre fondo sencillo. | Fondo oscuro o gris, luz clara y acento azul discreto. |
| IMG-04 | `coleccion-studio-conjunto.jpg` | Colecciones | Studio | Fotografía de prendas o conjunto deportivo coordinado. | Cuadrada o vertical; aproximada 1:1 o 4:5. | Composición de conjunto completo o prendas ordenadas con espacio alrededor. | Evitar elementos decorativos que distraigan; conservar el mismo tratamiento Studio que los productos. |
| IMG-05 | `producto-camiseta-pulse.jpg` | Productos | Studio | Camiseta Pulse, según la descripción demostrativa del catálogo. | Cuadrada o vertical; aproximada 1:1 o 4:5. | Prenda completa, centrada y con detalle suficiente para reconocer su forma. | Fondo limpio y luz que permita distinguir el material y el contorno. |
| IMG-06 | `producto-legging-motion.jpg` | Productos | Studio | Legging Motion, según la descripción demostrativa del catálogo. | Vertical; aproximada 4:5. | Prenda completa o modelo con encuadre que muestre claramente el legging. | Evitar poses o recortes que oculten la prenda; mantener coherencia de luz con los demás productos. |
| IMG-07 | `producto-short-sprint.jpg` | Productos | Studio | Short Sprint, según la descripción demostrativa del catálogo. | Cuadrada o vertical; aproximada 1:1 o 4:5. | Prenda completa o modelo con encuadre centrado en el short. | Mantener fondo neutro, iluminación clara y escala visual similar a las otras tarjetas. |
| IMG-08 | `producto-top-core.jpg` | Productos | Studio | Top Core, según la descripción demostrativa del catálogo. | Cuadrada o vertical; aproximada 1:1 o 4:5. | Prenda completa o modelo con encuadre centrado en el top. | Mostrar claramente la forma de la prenda; mantener el estilo de las demás imágenes de producto. |
| IMG-09 | `marca-lifestyle-urbano.jpg` | Presentación de marca | Lifestyle | Fotografía que transmita identidad urbana y deportiva de ActivaFit. | Horizontal; aproximada 3:2 o 16:9. | Escena con modelo en contexto, espacio disponible para acompañar el texto de marca. | Usar tratamiento consistente con Hero, con una escena distinta y sin sobrecargar la composición. |

Los nombres de archivo son propuestas iniciales y usan minúsculas con guiones. Las extensiones `.jpg` pueden cambiar a `.webp` al seleccionar el formato final.

## 3. Recomendaciones técnicas

- Preferir **WebP** para publicación; usar **JPG** como alternativa compatible.
- Optimizar el peso de cada archivo sin introducir artefactos visibles ni perder claridad en las prendas.
- Elegir resolución suficiente para pantallas de escritorio y móviles. Evitar una única imagen pequeña que deba ampliarse mucho.
- Cuando el diseño lo necesite, preparar alternativas responsivas o usar imágenes responsivas para entregar un recurso apropiado al tamaño de pantalla.
- No fijar dimensiones en píxeles en esta etapa: la resolución y el recorte dependerán del diseño final de cada sección.
- Añadir texto alternativo descriptivo que indique lo relevante de la imagen y el producto o contexto. Si una imagen es solo decorativa y no aporta información, usar un texto alternativo vacío en la implementación.

## 4. Organización de archivos

Propuesta sencilla, sin subcarpetas adicionales:

```text
assets/
└── images/
    ├── hero-lifestyle-urbano.webp
    ├── coleccion-lifestyle-hombre.webp
    ├── coleccion-studio-mujer.webp
    ├── coleccion-studio-conjunto.webp
    ├── producto-camiseta-pulse.webp
    ├── producto-legging-motion.webp
    ├── producto-short-sprint.webp
    ├── producto-top-core.webp
    └── marca-lifestyle-urbano.webp
```

Una carpeta plana es suficiente para los nueve recursos previstos y permite encontrarlos por el prefijo de su sección sin crear una estructura innecesaria.

## 5. Criterios de selección y licencias

Antes de usar una imagen, comprobar que su autorización de uso sea compatible con el proyecto y conservar la información de licencia o atribución que corresponda. Elegir fuentes confiables; no asumir ni inventar licencias o créditos. Descartar imágenes con marcas de agua, marcas de terceros protagonistas, baja resolución o compresión excesiva. La imagen debe ajustarse a la identidad de ActivaFit y a los criterios de esta guía.

## Decisiones pendientes antes de obtener fotografías

Se requiere seleccionar las imágenes concretas y comprobar sus permisos de uso y atribuciones aplicables. También se definirá la resolución y el recorte finales cuando esté establecido el diseño de cada sección. No se propone aquí ninguna fuente, licencia ni atribución específica.
