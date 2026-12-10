# activafit


## Nombre y descripcion del proyecto

ActivaFit es una página web de presentación para una marca de ropa deportiva. Su propósito es mostrar la identidad de la marca, presentar sus colecciones y productos, comunicar sus principales características y ofrecer un espacio de contacto para las personas interesadas. La página se plantea como una landing page: un sitio de una sola página en el que el usuario puede recorrer distintas secciones mediante la navegación.
La propuesta visual combina una estética deportiva y urbana con una presentación moderna y tecnológica. El uso de fondos oscuros, texto claro y acentos azules ayuda a mantener una identidad visual reconocible a lo largo de la página. El logotipo, los títulos, las imágenes y los botones trabajan juntos para dar continuidad a esa identidad



## nombres y codigo

0192876 Julian Andres Garcia
0192866 Michael David Bello Lopez

## Objetivo de la landing page

El objetivo principal es presentar ActivaFit de manera clara y atractiva, permitiendo que el visitante conozca la marca y explore lo que ofrece. Para ello, el sitio reúne una introducción visual, colecciones destacadas, un catálogo demostrativo, beneficios, información de marca, preguntas frecuentes y un formulario de contacto.
Es importante entender el alcance real de esta versión: se trata de una demostración académica de una página informativa. Los productos y precios que aparecen son demostrativos. El formulario comprueba los datos introducidos, pero no envía el mensaje a un correo ni lo almacena. Tampoco se implementan carrito de compras, pagos, cuentas de usuario ni una administración de inventario. Esta delimitación permite concentrar el trabajo en la presentación, la estructura web y las interacciones básicas que sí forman parte del proyecto.


## tecnologias utilizadas

HTML: estructura y contenido

HTML define los elementos que forman la página y la relación entre ellos. En ActivaFit se utiliza para construir el encabezado, los enlaces, las secciones, las tarjetas, las imágenes, las listas, las preguntas frecuentes y el formulario. También se utilizan atributos como id y class. El ID identifica un elemento concreto y permite enlazarlo desde la navegación o localizarlo desde JavaScript. Las clases agrupan elementos para aplicarles estilos comunes desde CSS.
El documento emplea etiquetas semánticas como header, nav, main, section, article y footer. Estas etiquetas ayudan a organizar el contenido según su función, haciendo que la estructura sea más comprensible tanto para quienes leen el código como para las tecnologías que interpretan la página.

CSS: presentación y adaptación

CSS determina cómo se ve la estructura creada en HTML. En el proyecto se encarga de la identidad visual oscura con acentos azules, de las tipografías, del aspecto de los botones, de las tarjetas y del espaciado entre secciones. Los selectores de clase, escritos con un punto delante del nombre, permiten aplicar estilos a los componentes que comparten una misma clase.
Además de la apariencia, CSS organiza la distribución de los elementos. Flexbox y Grid permiten alinear y distribuir contenido; las propiedades de ancho máximo ayudan a mantener el contenido dentro de una medida legible; y las media queries ajustan el diseño para dispositivos con pantallas más pequeñas. Por eso, CSS no solo decora la página: también participa en su estructura visual y en su adaptación.

JavaScript: interacción y validación

JavaScript se utiliza en esta versión principalmente para controlar el formulario de contacto. El archivo busca el formulario mediante su ID y obtiene los campos que debe revisar. Después escucha eventos, como input cuando el usuario modifica un campo y submit cuando intenta enviar el formulario.
Cuando se intenta enviar, el script evita el envío convencional y revisa los campos. Comprueba que los datos obligatorios no estén vacíos, detecta cuando nombre, asunto o mensaje contienen únicamente espacios y verifica que el correo tenga un formato válido. Si encuentra errores, muestra mensajes junto a los campos y dirige el foco al primer campo inválido. Si todos los campos pasan la validación, presenta un mensaje que aclara que se trata de una demostración y que el mensaje no ha sido enviado.
En este proyecto JavaScript no se encarga de construir toda la página ni de controlar el menú móvil. Su responsabilidad está delimitada a la validación y a la presentación de mensajes del formulario. Mantener esa función acotada hace que el código sea más fácil de comprender y explicar.

## funcionalidades implementadas

El archivo JavaScript de ActivaFit se encarga principalmente de la validación del formulario de contacto.

Primero, identifica el formulario mediante su ID y obtiene los cuatro campos que debe revisar: nombre, correo, asunto y mensaje. Después organiza esos campos en un arreglo llamado `formFields`, donde también se guardan los mensajes que aparecerán cuando se detecte algún error.

El código utiliza dos funciones principales. La primera, `getValidationMessage`, revisa el contenido de cada campo y determina si existe algún error. La segunda, `validateField`, utiliza ese resultado para mostrar u ocultar los mensajes correspondientes y actualizar el estado de validación.

También se utilizan dos eventos importantes. El evento `input` permite detectar cuando el usuario modifica un campo y actualizar su validación. El evento `submit` se activa cuando intenta enviar el formulario. En ese momento se revisan todos los campos, se evita el envío convencional y, si existe algún error, el cursor se dirige al primer campo incorrecto.

Finalmente, cuando todos los campos son válidos, se muestra un mensaje de confirmación. Sin embargo, el formulario es una demostración académica: valida la información, pero no envía ni almacena los datos.

## Catálogo inicial demostrativo

Las categorías y los cuatro productos siguientes sirven para definir el contenido de la landing page.

 Categorías

- Ropa deportiva para hombre
- Ropa deportiva para mujer
- Accesorios deportivos
- Tops y camisetas
- Pantalones, shorts y leggings

Productos iniciales

| Producto | Categoría | Descripción | Precio ilustrativo |
|---|---|---|---:|
| Camiseta Pulse | Tops y camisetas | Camiseta deportiva de diseño sencillo para entrenamiento o uso diario. | $89.900 COP |
| Legging Motion | Mujer; pantalones y leggings | Legging deportivo de corte largo y estilo minimalista. | $129.900 COP |
| Short Sprint | Hombre; pantalones y leggings | Short deportivo ligero de silueta simple. | $99.900 COP |
| Top Core | Mujer; tops y camisetas | Top deportivo de diseño limpio para combinar con prendas de entrenamiento. | $79.900 COP |


## Estructura de contenido de ActivaFit

Las secciones se presentan en el orden previsto para la landing page.

| Orden y sección | Objetivo | Contenido previsto | Elementos visuales y acciones |
|---|---|---|---|
| 1. Header y navegación | Identificar la marca y facilitar el recorrido. | Nombre o logotipo ActivaFit y enlaces a las secciones. | Fondo oscuro, acento azul eléctrico y navegación adaptable; enlaces a secciones de la página. |
| 2. Hero | Presentar la propuesta de ActivaFit e invitar a explorar. | Frase breve de marca y llamada a explorar la tienda. | Fotografía Lifestyle, tipografía clara y botón que conduce a las colecciones. |
| 3. Colecciones destacadas | Facilitar la exploración por colección. | Colecciones organizadas por público o tipo de producto. | Combinación de fotografías Lifestyle y Studio, con tarjetas tituladas y enlaces internos. |
| 4. Productos populares | Mostrar una selección breve del catálogo. | Cuatro productos de muestra con descripción y precio ilustrativo. | Fotografías Studio y tarjetas con nombre, descripción, precio en COP y acción visual para explorar. |
| 5. Beneficios | Resumir atributos generales de la propuesta de marca. | Mensajes breves sobre comodidad, estilo y uso deportivo. | Bloques gráficos sencillos con iconos; los mensajes se definirán sin afirmar condiciones comerciales no aprobadas. |
| 6. Presentación de marca | Comunicar la identidad de ActivaFit. | Texto breve sobre su estilo urbano, deportivo y minimalista. | Fotografía Lifestyle y composición limpia con texto breve. |
| 7. Testimonios | Reservar un espacio para opiniones de clientes. | Testimonios por definir cuando existan opiniones autorizadas. | Tarjetas de texto; no se publicarán testimonios inventados. |
| 8. Preguntas frecuentes | Responder dudas comunes de forma clara. | Preguntas y respuestas por definir según la información aprobada. | Lista o paneles desplegables; el contenido se completará cuando se definan las respuestas. |
| 9. Contacto y footer | Cerrar la página y facilitar el acceso a datos de contacto. | Enlaces de navegación y espacios para contacto o redes, cuando se definan. | Fondo oscuro, acentos discretos y enlaces; no se mostrarán datos ficticios. |


# Requisitos del proyecto ActivaFit

## Objetivo general

Definir y construir una landing page clara y visualmente coherente para presentar una tienda de ropa deportiva dirigida a público masculino y femenino.

## Objetivos específicos

- Comunicar la identidad de ActivaFit y su propuesta de ropa deportiva.
- Organizar las categorías y una selección inicial de productos para que se encuentren con facilidad.
- Ofrecer una experiencia visual adaptable a pantallas de distintos tamaños.
- Mantener una implementación académica de complejidad moderada con HTML5, CSS3 y JavaScript vanilla.

## Público objetivo

Personas que buscan ropa para actividad física y uso cotidiano, con propuestas para hombres y mujeres. La landing page tendrá una estética urbana, deportiva y tecnológica, sin limitarse a una disciplina deportiva específica.

## Requisitos funcionales

- Presentar el nombre y la identidad visual de ActivaFit.
- Permitir recorrer las secciones mediante navegación visible.
- Mostrar categorías y una selección de productos con nombre, descripción y precio demostrativo.
- Incluir llamadas a la acción visuales para explorar la oferta y llegar a la información de contacto cuando esta se defina.
- Presentar información de forma legible en dispositivos móviles y de escritorio.