import type { LocaleContent } from "../types";

const content: LocaleContent = {
  home: {
    title: "worldof.tools: herramientas gratis que funcionan en tu navegador",
    metaDescription:
      "Herramientas gratis para comprimir, convertir y redimensionar video, imágenes, audio y PDF. Todo funciona en tu navegador. Tus archivos nunca salen de tu dispositivo.",
    h1: "Herramientas gratuitas para archivos que funcionan en tu navegador",
    intro:
      "Comprime, convierte y edita video, audio, imágenes y PDF. No necesitas cuenta, y tus archivos nunca salen de tu dispositivo.",
  },
  tools: [
    {
      slug: "compress-pdf",
      localSlug: "comprimir-pdf",
      primaryKeyword: "comprimir pdf",
      secondaryKeywords: [
        "reducir tamaño de pdf",
        "comprimir pdf escaneado",
        "compresor de pdf",
        "reducir pdf para correo",
      ],
      title: "Comprimir PDF en línea, gratis y sin subir archivos",
      h1: "Comprimir PDF",
      blurb: "Ideal para escaneos y PDF con muchas fotos",
      metaDescription:
        "Comprimir PDF en tu navegador, guardando cada página como una imagen más pequeña. Ideal para escaneos y PDF con fotos. No se sube nada. Revisa el tamaño final.",
      shortAnswer:
        "Para comprimir PDF y reducir su tamaño, elige el archivo, selecciona Ligera, Media o Fuerte y presiona Comprimir PDF. Cada página se guarda como imagen JPEG con menor resolución, lo que reduce mucho los escaneos. El texto pasa a formar parte de la imagen, así que ya no se puede seleccionar.",
      actionLabel: "Comprimir PDF",
      howItWorks: [
        "Elige el PDF. PDF.js lo abre en tu navegador.",
        "Elige un nivel. Media, a 110 DPI, es la opción por defecto y reduce un PDF escaneado sin perder legibilidad.",
        "Este compresor de PDF dibuja cada página como una imagen JPEG y crea un PDF nuevo con el mismo tamaño de página.",
        "Si el resultado no pesa menos, por ejemplo en un PDF que es sobre todo texto, la herramienta te lo dice y no guarda nada.",
        "Descarga el PDF más pequeño, por ejemplo para enviarlo por correo.",
      ],
      facts: [
        {
          label: "Dónde funciona",
          value: "En tu navegador, en tu dispositivo. No se sube nada",
        },
        {
          label: "Método",
          value:
            "Cada página se vuelve a dibujar como imagen JPEG con la resolución elegida",
        },
        {
          label: "Niveles",
          value: "Ligera 150 DPI, Media 110 DPI, Fuerte 72 DPI",
        },
        {
          label: "Ideal para",
          value: "Documentos escaneados y PDF con muchas fotos",
        },
        {
          label: "Texto",
          value:
            "Pasa a formar parte de la imagen, así que ya no se puede seleccionar, buscar ni copiar",
        },
        {
          label: "Límite de páginas",
          value: "Hasta 300 páginas a la vez",
        },
        {
          label: "Tamaño máximo",
          value:
            "200 MB por archivo en computadora, 100 MB por archivo en teléfono",
        },
        {
          label: "Navegadores",
          value: "Versiones actuales de Chrome, Edge, Firefox y Safari",
        },
      ],
      faqs: [
        {
          q: "¿Cómo hago un PDF más pequeño para enviarlo por correo?",
          a: "Elígelo aquí y presiona Comprimir PDF. En escaneos, Media suele dejar el archivo muy por debajo de 25 MB. Luego compara el tamaño con el límite de tu correo.",
        },
        {
          q: "¿Por qué no puedo seleccionar el texto después de comprimir?",
          a: "Cada página se guarda como imagen, y eso es lo que hace que los escaneos pesen mucho menos. Conserva el original si necesitas copiar el texto.",
        },
        {
          q: "¿Por qué mi PDF no se hizo más pequeño?",
          a: "Los PDF que son sobre todo texto escrito ya son compactos. Convertirlos en imágenes los haría más pesados, así que la herramienta se detiene y te lo indica.",
        },
        {
          q: "¿Se sube mi PDF al comprimirlo?",
          a: "No. Las páginas se dibujan y se guardan en tu navegador, así que el archivo se queda en tu dispositivo.",
        },
      ],
      strip: [
        {
          title: "Se queda en tu dispositivo",
          detail: "Tu archivo nunca se sube",
        },
        {
          title: "Hasta 200 MB",
          detail: "En computadora",
        },
        {
          title: "PDF más pequeño",
          detail: "Páginas guardadas como imágenes",
        },
      ],
      options: {
        level: {
          label: "Compresión",
          choices: {
            light: "Ligera: 150 DPI, mejor calidad",
            medium: "Media: 110 DPI, equilibrada",
            strong: "Fuerte: 72 DPI, archivo más pequeño",
          },
        },
      },
    },
    {
      slug: "merge-pdf",
      localSlug: "unir-pdf",
      primaryKeyword: "unir pdf",
      secondaryKeywords: [
        "juntar pdf",
        "combinar pdf",
        "combinar archivos pdf",
        "unir pdf en orden",
      ],
      title: "Unir PDF en tu navegador, sin subir nada",
      h1: "Unir PDF en un solo archivo",
      blurb: "Hasta 50 PDF en tu orden, guardados como merged.pdf",
      metaDescription:
        "Unir PDF en el orden que elijas. Elige hasta 50 PDF y descarga un solo archivo llamado merged.pdf. Funciona en tu navegador y no se sube nada.",
      shortAnswer:
        "Para unir PDF y combinar archivos PDF en orden, elige dos o más, ordénalos y presiona Unir PDF para descargar merged.pdf. Todo ocurre en tu navegador.",
      actionLabel: "Unir PDF",
      howItWorks: [
        "Elige dos o más PDF, hasta 50 en total. Aparecen en una lista.",
        "Usa Mover arriba y Mover abajo para ordenarlos, o Quitar para sacar un archivo de la lista.",
        "Presiona Añadir más archivos si necesitas agregar otro PDF.",
        "Presiona Unir PDF para juntar PDF en uno solo. Las páginas se unen en el orden de la lista.",
        "Descarga merged.pdf.",
      ],
      facts: [
        {
          label: "Dónde funciona",
          value: "En tu navegador, en tu dispositivo. No se sube nada",
        },
        {
          label: "Entrada",
          value: "Dos o más PDF, hasta 50",
        },
        {
          label: "Salida",
          value: "Un PDF llamado merged.pdf",
        },
        {
          label: "Calidad",
          value:
            "Las páginas se copian tal cual, no se vuelven a dibujar, así que el texto sigue seleccionable y la calidad no cambia",
        },
        {
          label: "No se conserva",
          value:
            "Marcadores. Los campos de formulario que se pueden llenar tal vez no funcionen en el archivo unido",
        },
        {
          label: "Archivos bloqueados",
          value:
            "Un PDF con contraseña debe desbloquearse antes de unirlo. La herramienta indica cuál archivo está bloqueado",
        },
        {
          label: "Tamaño máximo",
          value:
            "200 MB por archivo en computadora, 100 MB por archivo en teléfono",
        },
        {
          label: "Navegadores",
          value: "Versiones actuales de Chrome, Edge, Firefox y Safari",
        },
      ],
      faqs: [
        {
          q: "¿Cómo combino dos archivos PDF en uno?",
          a: "Elige los dos PDF, ponlos en orden con Mover arriba y Mover abajo, y presiona Unir PDF. Descargas un solo archivo llamado merged.pdf.",
        },
        {
          q: "¿Unir PDF baja la calidad?",
          a: "No. Las páginas se copian tal cual, en lugar de volver a dibujarse, así que el texto sigue seleccionable y la calidad no cambia.",
        },
        {
          q: "¿Puedo cambiar el orden de las páginas?",
          a: "Sí. Las páginas se unen en el orden de la lista, así que usa Mover arriba y Mover abajo para pasar un archivo antes o después de otro.",
        },
        {
          q: "¿Por qué no se une mi PDF?",
          a: "Un PDF con contraseña tiene que desbloquearse antes de unirlo. La herramienta te indica cuál archivo está bloqueado.",
        },
      ],
      strip: [
        {
          title: "Se queda en tu dispositivo",
          detail: "Tu archivo nunca se sube",
        },
        {
          title: "Hasta 200 MB",
          detail: "Por archivo, en computadora",
        },
        {
          title: "Un PDF de salida",
          detail: "Páginas copiadas tal cual",
        },
      ],
    },
    {
      slug: "pdf-to-jpg",
      localSlug: "pdf-a-jpg",
      primaryKeyword: "pdf a jpg",
      secondaryKeywords: [
        "convertir pdf a imagen",
        "pasar pdf a jpg",
        "guardar pdf como jpeg",
        "páginas de pdf a jpg",
      ],
      title: "Convertir PDF a JPG, hecho en tu navegador",
      h1: "Convertir PDF a JPG",
      blurb: "72, 150 o 300 DPI, hasta 100 páginas a la vez",
      metaDescription:
        "Convierte un PDF a JPG, una imagen por página, en 72, 150 o 300 DPI. Elige páginas, hasta 100 a la vez. Se hace en tu navegador y no se sube nada.",
      shortAnswer:
        "Para convertir un PDF a JPG, guardar una página de PDF como JPEG o pasar cualquier PDF a imagen, elige el archivo, selecciona 72, 150 o 300 DPI y presiona Convertir a JPG.",
      actionLabel: "Convertir a JPG",
      howItWorks: [
        "Elige un PDF. PDF.js, el lector de PDF hecho por Mozilla, lo abre en tu navegador.",
        "Elige una resolución: 72 DPI para un archivo pequeño, 150 DPI para verse nítido en pantalla o 300 DPI para imprimir.",
        "Deja Páginas vacío para convertir todas, o escribe páginas como 1-3, 5.",
        "Para convertir páginas de PDF a imágenes, presiona Convertir a JPG. Un resultado de una página se descarga como JPG, y si son más páginas se descargan en un archivo ZIP.",
      ],
      facts: [
        {
          label: "Dónde funciona",
          value: "En tu navegador, en tu dispositivo. No se sube nada",
        },
        {
          label: "Resolución",
          value:
            "72 DPI para un archivo pequeño, 150 DPI para verse nítido en pantalla (la opción por defecto) o 300 DPI para imprimir",
        },
        {
          label: "Salida",
          value:
            "Un JPG si el resultado es de una página, o un archivo ZIP con nombres como page-001.jpg si son más páginas",
        },
        {
          label: "Límite de páginas",
          value: "Hasta 100 páginas a la vez",
        },
        {
          label: "Fondo",
          value:
            "Las páginas tienen fondo blanco, y los JPG se guardan con calidad 90",
        },
        {
          label: "Páginas grandes",
          value:
            "Las páginas muy grandes se reducen para quedar por debajo de unos 16 millones de píxeles",
        },
        {
          label: "Texto",
          value:
            "El texto del JPG forma parte de la imagen, así que ya no se puede seleccionar ni buscar",
        },
        {
          label: "Contraseñas",
          value: "No se admiten PDF protegidos con contraseña",
        },
        {
          label: "Tamaño máximo",
          value:
            "200 MB por archivo en computadora, 100 MB por archivo en teléfono",
        },
        {
          label: "Navegadores",
          value: "Versiones actuales de Chrome, Edge, Firefox y Safari",
        },
      ],
      faqs: [
        {
          q: "¿Qué resolución debo elegir para pasar un PDF a JPG?",
          a: "Usa 150 DPI para la mayoría de las páginas, ya que se ve nítido en pantalla. Elige 300 DPI si vas a imprimir el JPG, o 72 DPI cuando importe más el tamaño del archivo.",
        },
        {
          q: "¿Cómo convierto solo algunas páginas a JPG?",
          a: "Escribe las páginas en el campo Páginas, por ejemplo 1-3, 5. Déjalo vacío para convertir todas.",
        },
        {
          q: "¿Puedo convertir a JPG un PDF con contraseña?",
          a: "No. Los PDF con contraseña no se admiten.",
        },
        {
          q: "¿Puedo seguir seleccionando el texto en el JPG?",
          a: "No. El texto del JPG forma parte de la imagen, así que no se puede seleccionar ni buscar.",
        },
      ],
      strip: [
        {
          title: "Se queda en tu dispositivo",
          detail: "Tu archivo nunca se sube",
        },
        {
          title: "Hasta 200 MB",
          detail: "En computadora",
        },
        {
          title: "JPG o ZIP de salida",
          detail: "Una imagen por página",
        },
      ],
      options: {
        dpi: {
          label: "Resolución",
          choices: {
            "72": "72 DPI, archivo pequeño",
            "150": "150 DPI, nítido en pantalla",
            "300": "300 DPI, para imprimir",
          },
        },
        pages: {
          label: "Páginas",
          hint: "Déjalo vacío para todas las páginas, o escribe páginas como 1-3, 5.",
          placeholder: "Todas las páginas",
        },
      },
    },
    {
      slug: "image-to-pdf",
      localSlug: "imagen-a-pdf",
      primaryKeyword: "imagen a pdf",
      secondaryKeywords: [
        "jpg a pdf",
        "fotos a pdf",
        "convertir foto a pdf",
        "combinar imágenes en pdf",
      ],
      title: "Imagen a PDF en línea, sin subir archivos",
      h1: "Convertir imagen a PDF",
      blurb: "Una imagen por página, en A4, carta o tamaño original",
      metaDescription:
        "Convierte una imagen a PDF, o varias, con una imagen por página. Elige el orden, A4, carta o la forma de cada imagen. Se hace en tu navegador.",
      shortAnswer:
        "Para convertir una imagen a PDF, como JPG a PDF, PNG a PDF o varias fotos en un solo PDF, elige una o más imágenes, ordénalas y presiona Crear PDF. Cada imagen se convierte en una página creada en tu navegador.",
      actionLabel: "Crear PDF",
      howItWorks: [
        "Elige una imagen o varias para convertir imágenes en PDF. Aparecen en una lista.",
        "Usa Mover arriba y Mover abajo para ordenar las páginas, o Quitar para sacar una imagen de la lista.",
        "Agrega más archivos con el botón Añadir más archivos si los necesitas.",
        "Elige el tamaño de página: la forma de la imagen, A4 o carta.",
        "Presiona Crear PDF y descarga el archivo.",
      ],
      facts: [
        {
          label: "Dónde funciona",
          value: "En tu navegador, en tu dispositivo. No se sube nada",
        },
        {
          label: "Entrada",
          value: "JPG, PNG, WebP, HEIC y otros formatos comunes de imagen",
        },
        {
          label: "Salida",
          value: "Un PDF con una imagen por página",
        },
        {
          label: "Tamaño de página",
          value: "La misma forma que cada imagen, A4 o carta",
        },
        {
          label: "Diseño de página",
          value:
            "En A4 y carta la imagen queda centrada con un margen. Las imágenes anchas ponen la página en horizontal",
        },
        {
          label: "Calidad de imagen",
          value:
            "Las imágenes se guardan como JPG con calidad 90. Las imágenes muy grandes se reducen a 3000 píxeles en el lado más largo",
        },
        {
          label: "Límite",
          value:
            "Hasta 50 imágenes, 50 MB cada una en computadora y 30 MB cada una en teléfono",
        },
        {
          label: "Navegadores",
          value:
            "Chrome y Edge 69 o posterior, Firefox 105 o posterior, Safari 16.4 o posterior",
        },
      ],
      faqs: [
        {
          q: "¿Cómo pongo varias imágenes en un solo PDF?",
          a: "Elige las imágenes juntas, luego ordénalas con Mover arriba y Mover abajo. Presiona Crear PDF, y cada imagen será una página en el orden que ves.",
        },
        {
          q: "¿Puedo cambiar el tamaño de página?",
          a: "Sí. Elige la forma de la imagen, A4 o carta. En A4 y carta la imagen queda centrada con un margen.",
        },
        {
          q: "¿Cuántas imágenes puedo agregar?",
          a: "Hasta 50 imágenes. Cada una puede pesar hasta 50 MB en computadora o 30 MB en teléfono.",
        },
        {
          q: "¿El PDF pierde calidad de imagen?",
          a: "Las imágenes se guardan como JPG con calidad 90 dentro del PDF. Las imágenes muy grandes primero se reducen a 3000 píxeles en el lado más largo.",
        },
      ],
      strip: [
        {
          title: "Se queda en tu dispositivo",
          detail: "Tu archivo nunca se sube",
        },
        {
          title: "Hasta 50 MB",
          detail: "Por archivo, en computadora",
        },
        {
          title: "PDF de salida",
          detail: "Una imagen por página",
        },
      ],
      options: {
        page: {
          label: "Tamaño de página",
          choices: {
            fit: "La misma forma que cada imagen",
            a4: "A4",
            letter: "Carta",
          },
        },
      },
    },
    {
      slug: "compress-image",
      localSlug: "comprimir-imagen",
      primaryKeyword: "comprimir imagen",
      secondaryKeywords: [
        "reducir peso de imagen",
        "comprimir foto",
        "compresor de imágenes en línea",
        "comprimir foto a 500 KB",
      ],
      title: "Comprimir imagen en línea a cualquier tamaño en KB, sin subir",
      h1: "Comprimir imagen",
      blurb: "Límite en KB a tu medida, 500 KB por defecto para fotos",
      metaDescription:
        "Comprimir imagen en tu navegador a 500 KB o al tamaño que escribas. Primero baja la calidad, y después reduce los píxeles. No se sube nada. Revisa el peso.",
      shortAnswer:
        "Para reducir el peso de una imagen o reducir el tamaño de una foto con este compresor de imágenes en línea, elige una imagen, deja el límite de 500 KB o escribe tu propio límite en KB, y presiona Comprimir imagen.",
      actionLabel: "Comprimir imagen",
      howItWorks: [
        "Elige una foto JPG, PNG, WebP o HEIC desde tu teléfono o computadora.",
        "Deja el límite por defecto de 500 KB o escribe el límite exacto en KB que pide tu sitio para comprimir foto a ese peso.",
        "El proceso prueba niveles de calidad JPEG entre 92 y 60 para conservar la nitidez.",
        "Solo si la foto sigue pesando más que tu límite con calidad 60, se reducen las dimensiones en píxeles y se vuelve a revisar.",
        "Revisa el JPG comprimido y descárgalo desde tu navegador.",
      ],
      facts: [
        {
          label: "Tamaño objetivo",
          value: "500 KB por defecto. Escribe cualquier límite en KB que necesites",
        },
        {
          label: "Uso típico",
          value:
            "Subidas a sitios web con alta resolución, fotos de portafolio y archivos adjuntos de correo",
        },
        {
          label: "Formato de salida",
          value: "JPG",
        },
        {
          label: "Orden de compresión",
          value:
            "Prueba la calidad JPEG de 92 a 60 antes de reducir el ancho o el alto",
        },
        {
          label: "Dónde funciona",
          value: "En tu navegador, en tu dispositivo. No se sube nada",
        },
        {
          label: "Tamaño máximo",
          value: "50 MB en computadora, 30 MB en teléfono",
        },
        {
          label: "Navegadores",
          value:
            "Chrome y Edge 69 o posterior, Firefox 105 o posterior, Safari 16.4 o posterior",
        },
      ],
      faqs: [
        {
          q: "¿Cómo comprimo una imagen sin que se vea borrosa?",
          a: "Empieza con un límite como 500 KB. Así la herramienta solo ajusta la calidad JPEG y mantiene el ancho y alto originales en píxeles.",
        },
        {
          q: "¿Puedo escribir un límite en KB distinto de 500 KB?",
          a: "Sí. Escribe en el campo de KB el límite que necesites, por ejemplo 20, 50, 100 o 200.",
        },
        {
          q: "¿Qué pasa con el fondo transparente de un PNG?",
          a: "Como la compresión a un tamaño fijo genera un JPG, los píxeles con fondo transparente se rellenan con blanco sólido.",
        },
      ],
      strip: [
        {
          title: "Se queda en tu dispositivo",
          detail: "Tu archivo nunca se sube",
        },
        {
          title: "Meta de 500 KB",
          detail: "Escribe el tamaño que necesites",
        },
        {
          title: "JPG de salida",
          detail: "Revisado por debajo del límite",
        },
      ],
    },
    {
      slug: "resize-image",
      localSlug: "redimensionar-imagen",
      primaryKeyword: "redimensionar imagen",
      secondaryKeywords: [
        "cambiar tamaño de imagen",
        "redimensionar foto en píxeles",
        "reducir imagen en píxeles",
        "redimensionador de imágenes",
      ],
      title: "Redimensionar imagen en línea, gratis y sin subir archivos",
      h1: "Redimensionar imagen en línea",
      blurb: "Escribe ancho y alto en píxeles, o la mitad o un cuarto",
      metaDescription:
        "Redimensionar imagen en línea en píxeles, directo en tu navegador. Escribe ancho y alto, o usa la mitad o un cuarto del tamaño. No se sube nada.",
      shortAnswer:
        "Para redimensionar una imagen en píxeles, elige el archivo, escribe un ancho y un alto, y presiona Redimensionar imagen. Las proporciones se mantienen bloqueadas, salvo que las desactives.",
      actionLabel: "Redimensionar imagen",
      howItWorks: [
        "Elige una imagen. La página muestra una vista previa y el tamaño original en píxeles.",
        "Escribe un ancho o un alto. Mantener proporciones viene activado por defecto, así que el otro lado se completa solo.",
        "O presiona Mitad o Cuarto para llenar los dos campos a la vez.",
        "Presiona Redimensionar imagen para cambiar tamaño de imagen en tu navegador. Este redimensionador de píxeles vuelve a dibujar la imagen en el nuevo tamaño.",
        "Descarga la imagen redimensionada.",
      ],
      facts: [
        {
          label: "Dónde funciona",
          value: "En tu navegador, en tu dispositivo. No se sube nada",
        },
        {
          label: "Formato de salida",
          value:
            "JPG, PNG y WebP conservan su formato. Otros formatos se guardan como JPG",
        },
        {
          label: "Calidad",
          value: "Los JPG y WebP se guardan con calidad 90",
        },
        {
          label: "Lado más largo",
          value: "12000 píxeles",
        },
        {
          label: "Píxeles totales",
          value: "Unos 16 millones de píxeles",
        },
        {
          label: "Proporciones",
          value:
            "Se mantienen por defecto. Desactiva Mantener proporciones para definir ancho y alto por separado",
        },
        {
          label: "Tamaño máximo",
          value: "50 MB en computadora, 30 MB en teléfono",
        },
        {
          label: "Navegadores",
          value:
            "Chrome y Edge 69 o posterior, Firefox 105 o posterior, Safari 16.4 o posterior",
        },
      ],
      faqs: [
        {
          q: "¿Cómo redimensiono una imagen en píxeles?",
          a: "Elige la imagen, escribe un ancho o un alto en píxeles, y presiona Redimensionar imagen. Con Mantener proporciones activado, el otro lado se calcula por ti.",
        },
        {
          q: "¿Agrandar una imagen la hace más nítida?",
          a: "No. Hacer una imagen más grande que el original no agrega detalle, así que puede verse suave.",
        },
        {
          q: "¿Redimensionar conserva el formato de la imagen?",
          a: "JPG, PNG y WebP conservan su formato. Otros formatos se guardan como JPG. Los archivos JPG y WebP se guardan con calidad 90.",
        },
        {
          q: "¿Cuál es el tamaño más grande al que puedo redimensionar?",
          a: "El lado más largo puede llegar a 12000 píxeles, y el total puede ser de unos 16 millones de píxeles. No se permiten tamaños por encima de esos límites.",
        },
      ],
      strip: [
        {
          title: "Se queda en tu dispositivo",
          detail: "Tu archivo nunca se sube",
        },
        {
          title: "Hasta 50 MB",
          detail: "En computadora",
        },
        {
          title: "Mismo formato de salida",
          detail: "JPG, PNG y WebP se mantienen",
        },
      ],
    },
    {
      slug: "heic-to-jpg",
      localSlug: "heic-a-jpg",
      primaryKeyword: "heic a jpg",
      secondaryKeywords: [
        "convertir heic a jpg",
        "convertidor de heic a jpg",
        "convertir foto de iphone a jpg",
        "abrir foto heic en windows",
      ],
      title: "Convertir HEIC a JPG en línea, sin subir archivos",
      h1: "Convertir HEIC a JPG",
      blurb: "Abre fotos de iPhone en Windows y en formularios web",
      metaDescription:
        "Convertir HEIC a JPG en tu navegador. Elige la calidad, descarga el archivo y revisa el JPG. Tu foto de iPhone no se envía a ningún servidor.",
      shortAnswer:
        "Para convertir una foto de iPhone a JPG y abrir una foto HEIC en Windows, usa este convertidor de HEIC a JPG en tu navegador. Elige el archivo HEIC, selecciona una calidad y presiona Convertir a JPG.",
      actionLabel: "Convertir a JPG",
      howItWorks: [
        "Elige una foto HEIC o HEIF desde tu iPhone o tu computadora.",
        "Elige la calidad JPG: 92 para el archivo más pesado, 80 equilibrada o 60 para el más ligero.",
        "Presiona Convertir a JPG. Este convertidor de imagen HEIC decodifica la foto en tu navegador.",
        "La foto se gira a su posición correcta antes de guardarla.",
        "Descarga el archivo JPG cuando termine la conversión.",
      ],
      facts: [
        {
          label: "Dónde funciona",
          value: "En tu navegador, en tu dispositivo. No se sube nada",
        },
        {
          label: "Entrada",
          value: "Fotos HEIC o HEIF, como las que guarda un iPhone",
        },
        {
          label: "Salida",
          value: "JPG",
        },
        {
          label: "Calidad",
          value:
            "92 para el archivo más pesado, 80 equilibrada o 60 para el archivo más ligero",
        },
        {
          label: "Decodificación",
          value:
            "Safari lee HEIC por sí mismo. Otros navegadores descargan un decodificador cuando se convierte la primera foto",
        },
        {
          label: "Varias imágenes",
          value:
            "Un archivo HEIC que contiene varias imágenes entrega la principal",
        },
        {
          label: "Live Photos",
          value: "La parte de video de una Live Photo no se incluye",
        },
        {
          label: "Tamaño máximo",
          value: "50 MB en computadora, 30 MB en teléfono",
        },
        {
          label: "Navegadores",
          value:
            "Chrome y Edge 69 o posterior, Firefox 105 o posterior, Safari 16.4 o posterior",
        },
      ],
      faqs: [
        {
          q: "¿Cómo convierto una foto HEIC a JPG?",
          a: "Elige la foto HEIC, selecciona una calidad y presiona Convertir a JPG. Descarga el JPG cuando termine la conversión.",
        },
        {
          q: "¿Por qué mi foto de iPhone no se abre en Windows?",
          a: "Los iPhone guardan las fotos como HEIC por defecto. Muchas apps de Windows, sitios web y formularios de subida no pueden abrir HEIC, así que una copia JPG es más fácil de usar.",
        },
        {
          q: "¿Puedo convertir varias fotos HEIC a la vez?",
          a: "No. La herramienta convierte una foto a la vez, así que repite los pasos para cada imagen.",
        },
        {
          q: "¿El JPG conserva la orientación de la foto?",
          a: "Sí. La foto se gira a su posición correcta antes de guardarla, así que no sale de lado.",
        },
      ],
      strip: [
        {
          title: "Se queda en tu dispositivo",
          detail: "Tu archivo nunca se sube",
        },
        {
          title: "Hasta 50 MB",
          detail: "En computadora",
        },
        {
          title: "JPG de salida",
          detail: "Listo para descargar",
        },
      ],
      options: {
        quality: {
          label: "Calidad",
          choices: {
            "60": "Más baja, archivo más ligero",
            "80": "Equilibrada",
            "92": "Alta, archivo más pesado",
          },
        },
      },
      commonMistake: {
        message:
          "Esa foto ya es un JPG, así que no hay nada que convertir.",
        hint: "Un iPhone suele entregar a los sitios web una copia JPG cuando eliges una foto de la biblioteca. Para convertir un archivo HEIC original, elígelo desde la app Archivos, o abre esta página en una computadora.",
      },
    },
    {
      slug: "compress-video-to-size",
      localSlug: "comprimir-video",
      primaryKeyword: "comprimir video",
      secondaryKeywords: [
        "reducir tamaño de video",
        "comprimir video a un tamaño específico",
        "comprimir video a 10 MB",
        "reducir peso de video",
      ],
      title: "Comprimir video a un tamaño exacto, gratis y privado",
      h1: "Comprimir video a un tamaño exacto",
      blurb: "Escribe cualquier meta en MB y el bitrate se ajusta",
      metaDescription:
        "Comprimir video a un tamaño específico en MB. Elige la meta y la herramienta deja el archivo por debajo, en tu navegador. Sin subir nada ni crear cuenta.",
      shortAnswer:
        "Para comprimir video a un tamaño específico en MB, elige el archivo, escribe la meta que necesitas y presiona Comprimir video. Este reductor de video en tu navegador ajusta el bitrate según tu meta y la duración del clip, y luego revisa que el resultado quepa.",
      actionLabel: "Comprimir video",
      howItWorks: [
        "Elige un video desde tu teléfono o computadora. Se queda en tu dispositivo.",
        "Escribe el tamaño objetivo en MB, por ejemplo 10 MB, que es la opción por defecto.",
        "La herramienta divide el tamaño objetivo entre la duración del video para obtener un bitrate, y deja un pequeño margen de seguridad.",
        "Si ese bitrate es demasiado bajo para verse bien, también baja la resolución para reducir el tamaño del video sin dañar la imagen.",
        "Revisa el resultado para reducir el tamaño de video sin pasarte. Si el archivo supera la meta, la herramienta vuelve a intentarlo con un valor más bajo antes de que descargues.",
      ],
      facts: [
        {
          label: "Dónde funciona",
          value: "En tu navegador, en tu dispositivo",
        },
        {
          label: "Subida",
          value: "Ninguna. El video nunca se envía a un servidor",
        },
        {
          label: "Meta por defecto",
          value: "10 MB. Puedes escribir cualquier tamaño",
        },
        {
          label: "Cuenta",
          value: "No se necesita",
        },
        {
          label: "Formatos de entrada",
          value:
            "MP4, MOV, WebM y MKV, cuando tu navegador puede decodificar el video",
        },
        {
          label: "Formato de salida",
          value: "MP4 con video H.264 y audio AAC",
        },
        {
          label: "Tamaño máximo",
          value: "2 GB en computadora, 1 GB en teléfono",
        },
        {
          label: "Navegadores",
          value:
            "Chrome y Edge 94 o posterior, Safari 16.4 o posterior, Firefox 130 o posterior en computadora",
        },
      ],
      faqs: [
        {
          q: "¿Cómo comprimo un video a un tamaño específico?",
          a: "Elige el video, escribe el tamaño que necesitas en MB y presiona Comprimir video. La herramienta calcula el bitrate que cabe en tu meta y revisa el tamaño final antes de que descargues el archivo.",
        },
        {
          q: "¿Comprimir un video a un tamaño menor baja la calidad?",
          a: "Sí. Un archivo más pequeño tiene menos bits por cada segundo de video, así que se pierde algo de detalle. Los clips cortos conservan más calidad que los largos con el mismo tamaño objetivo. En videos largos y metas pequeñas, la herramienta baja la resolución para que la imagen se vea limpia.",
        },
        {
          q: "¿Mi video se sube a un servidor?",
          a: "No. Tu navegador lee el video y lo comprime. No se envía a ningún lado, así que también sirve para videos privados.",
        },
        {
          q: "¿Por qué el resultado pesa un poco menos que mi meta?",
          a: "La herramienta apunta a propósito un poco por debajo de tu meta. Los codificadores de video no llegan a un tamaño exacto, así que el margen asegura que el archivo quepa en el límite.",
        },
      ],
      strip: [
        {
          title: "Se queda en tu dispositivo",
          detail: "Tu archivo nunca se sube",
        },
        {
          title: "Meta de 10 MB",
          detail: "Escribe el tamaño que necesites",
        },
        {
          title: "MP4 de salida",
          detail: "Video H.264, audio AAC",
        },
      ],
    },
    {
      slug: "compress-video-for-whatsapp",
      localSlug: "comprimir-video-para-whatsapp",
      primaryKeyword: "comprimir video para whatsapp",
      secondaryKeywords: [
        "enviar video grande por whatsapp",
        "límite de tamaño de video en whatsapp",
        "comprimir video para enviar por whatsapp",
        "reducir video para whatsapp",
      ],
      title: "Comprimir video para WhatsApp, gratis y en tu navegador",
      h1: "Comprimir video para WhatsApp",
      blurb: "Meta de 64 MB, funciona en conexiones lentas y rápidas",
      metaDescription:
        "Comprimir video para WhatsApp en tu navegador. La meta de 64 MB cabe en el límite de video, también en conexiones lentas. Sin subir nada ni crear cuenta.",
      shortAnswer:
        "WhatsApp envía un video como medio de hasta 64 MB en una conexión lenta y de hasta 100 MB en una rápida. Para comprimir video para WhatsApp, deja la meta de 64 MB y así podrás enviar videos grandes por WhatsApp con cualquier conexión.",
      actionLabel: "Comprimir video",
      howItWorks: [
        "Elige el video que quieres enviar. Tu navegador lo lee, y nada se envía a WhatsApp todavía.",
        "La meta de 64 MB es el menor de los dos límites de video de WhatsApp, así que un solo archivo sirve para enviar video grande por WhatsApp con cualquier conexión.",
        "La herramienta ajusta el bitrate según esa meta y la duración del video, con un pequeño margen.",
        "Si el bitrate es demasiado bajo para una imagen limpia, primero se reduce la resolución.",
        "El resultado se revisa contra la meta. Si pesa más, se prueba un bitrate más bajo. Luego descarga el MP4.",
      ],
      facts: [
        {
          label: "WhatsApp: video enviado como medio con conexión rápida",
          value: "100 MB a 720p. Revisado 2026-12-02",
          sourceUrl: "https://faq.whatsapp.com/453914586839706/?locale=en_US",
        },
        {
          label: "WhatsApp: video enviado como medio con conexión lenta",
          value: "64 MB a 480p. Revisado 2026-12-02",
          sourceUrl: "https://faq.whatsapp.com/453914586839706/?locale=en_US",
        },
        {
          label: "WhatsApp: cualquier archivo enviado como documento",
          value: "2 GB. Revisado 2026-12-02",
          sourceUrl: "https://faq.whatsapp.com/453914586839706/?locale=en_US",
        },
        {
          label: "Meta en esta página",
          value:
            "64 MB por defecto, el menor de los dos límites de video de WhatsApp. Puedes escribir otro tamaño",
        },
        {
          label: "Formato de salida",
          value: "MP4 con video H.264 y audio AAC",
        },
        {
          label: "Dónde funciona",
          value: "En tu navegador, en tu dispositivo. No se sube nada",
        },
        {
          label: "Tamaño máximo",
          value: "2 GB en computadora, 1 GB en teléfono",
        },
        {
          label: "Navegadores",
          value:
            "Chrome y Edge 94 o posterior, Safari 16.4 o posterior, Firefox 130 o posterior en computadora",
        },
      ],
      faqs: [
        {
          q: "¿Cómo envío un video grande por WhatsApp?",
          a: "Comprímelo a 64 MB y envía el MP4 como video en WhatsApp. Un archivo demasiado grande para el límite de video se puede enviar como documento, que admite hasta 2 GB.",
        },
        {
          q: "¿Por qué la meta de WhatsApp es 64 MB?",
          a: "64 MB es el menor de los dos límites de video de WhatsApp. El límite con conexión rápida es 100 MB y el de conexión lenta es 64 MB, así que un archivo de 64 MB se envía en ambos casos.",
        },
        {
          q: "¿Puedo enviar un video de más de 2 GB por WhatsApp?",
          a: "No. Los documentos de WhatsApp tienen un límite de 2 GB, así que un video más grande debe recortarse a un clip más corto antes de enviarlo.",
        },
        {
          q: "¿Comprimir sube mi video?",
          a: "No. La compresión se hace en tu navegador. El MP4 solo se envía a WhatsApp cuando lo mandas desde tu teléfono o computadora.",
        },
      ],
      strip: [
        {
          title: "Se queda en tu dispositivo",
          detail: "Tu archivo nunca se sube",
        },
        {
          title: "Meta de 64 MB",
          detail: "De la página de ayuda de WhatsApp",
        },
        {
          title: "MP4 de salida",
          detail: "Video H.264, audio AAC",
        },
      ],
    },
    {
      slug: "mp4-to-mp3",
      localSlug: "mp4-a-mp3",
      primaryKeyword: "mp4 a mp3",
      secondaryKeywords: [
        "convertir mp4 a mp3",
        "extraer audio de video",
        "video a mp3",
        "convertidor de mp4 a mp3",
      ],
      title: "Convertir MP4 a MP3, gratis y sin subir archivos",
      h1: "Convertir MP4 a MP3",
      blurb: "Saca la pista de sonido a 192 kbps por defecto",
      metaDescription:
        "Convierte MP4 a MP3 en tu navegador. La pista de sonido se saca del video y se codifica como MP3 con la calidad que elijas. Sin subir nada y sin cuenta.",
      shortAnswer:
        "Para convertir video a MP3 con este convertidor de MP4 a MP3 en tu navegador, elige el video y presiona Convertir a MP3. Obtienes MP3 desde MP4 a 192 kbps por defecto, y la pista de imagen se descarta.",
      actionLabel: "Convertir a MP3",
      howItWorks: [
        "Elige un MP4, MOV, WebM u otro video de tu dispositivo.",
        "Para extraer audio de video, la herramienta encuentra la pista de sonido dentro del archivo y deja fuera la imagen.",
        "Decodifica ese sonido y lo codifica como MP3 con el bitrate que elegiste. El valor por defecto es 192 kbps.",
        "Si el video no tiene pista de sonido, la herramienta se detiene y muestra un error claro.",
        "Descarga el archivo MP3.",
      ],
      facts: [
        {
          label: "Dónde funciona",
          value: "En tu navegador, en tu dispositivo. No se sube nada",
        },
        {
          label: "Formatos de entrada",
          value: "MP4, MOV, WebM y otros archivos de video comunes",
        },
        {
          label: "Formato de salida",
          value: "MP3",
        },
        {
          label: "Opciones de calidad",
          value: "De 64 a 320 kbps. El valor por defecto es 192 kbps",
        },
        {
          label: "Tamaño máximo",
          value: "2 GB en computadora, 1 GB en teléfono",
        },
        {
          label: "Navegadores",
          value:
            "Chrome y Edge 94 o posterior, Firefox 130 o posterior, Safari 26 o posterior",
        },
      ],
      faqs: [
        {
          q: "¿Cómo obtengo audio MP3 de un video MP4?",
          a: "Elige el MP4 en esta página y presiona Convertir a MP3. El sonido se toma del video y se guarda como archivo MP3 que puedes descargar.",
        },
        {
          q: "¿Convertir MP4 a MP3 pierde calidad?",
          a: "Un poco, a menudo. El sonido se decodifica y se vuelve a codificar como MP3, lo que agrega algo de pérdida. Elegir 320 kbps conserva más detalle, y el valor por defecto es 192 kbps.",
        },
        {
          q: "¿Qué pasa si mi video no tiene sonido?",
          a: "La herramienta muestra un error claro en lugar de crear un MP3, porque no hay pista de sonido que convertir.",
        },
        {
          q: "¿Mi video se sube cuando lo convierto?",
          a: "No. Tu navegador lee el video y crea el MP3, así que el archivo se queda en tu teléfono o computadora.",
        },
      ],
      strip: [
        {
          title: "Se queda en tu dispositivo",
          detail: "Tu archivo nunca se sube",
        },
        {
          title: "Hasta 2 GB",
          detail: "En computadora",
        },
        {
          title: "MP3 de salida",
          detail: "Listo para descargar",
        },
      ],
      options: {
        bitrate: {
          label: "Calidad del MP3",
          choices: {
            "64": "64 kbps, el más ligero",
            "96": "96 kbps, ligero",
            "128": "128 kbps, estándar",
            "192": "192 kbps, alta",
            "320": "320 kbps, la mejor",
          },
        },
      },
    },
  ],
  limitPages: [
    {
      slug: "whatsapp-video-size-limit",
      localSlug: "limite-de-video-en-whatsapp",
      platform: "WhatsApp",
      primaryKeyword: "límite de video en whatsapp",
      title: "Límite de video en WhatsApp: 100 MB, 64 MB y 2 GB",
      h1: "Límite de video en WhatsApp",
      metaDescription:
        "Límite de video en WhatsApp: 100 MB a 720p con conexión rápida y 64 MB a 480p con conexión lenta. Documentos de hasta 2 GB. Con fuente y fecha.",
      shortAnswer:
        "El límite de video en WhatsApp es de 100 MB a 720p con conexión rápida y de 64 MB a 480p con conexión lenta. Cualquier archivo enviado como documento puede pesar hasta 2 GB.",
      tips: [
        "Comprime el video a 64 MB. Ese tamaño pasa en conexiones lentas y rápidas por igual.",
        "Recorta el video a la parte que necesitas. Un clip más corto pesa menos.",
        "Para conservar la calidad completa, envía el video como documento en lugar de como medio. Los documentos pueden pesar hasta 2 GB.",
      ],
      faqs: [
        {
          q: "¿Cuál es el tamaño máximo de video en WhatsApp?",
          a: "100 MB a 720p cuando tu conexión es rápida, y 64 MB a 480p cuando es lenta. Eso aplica a los videos enviados como medio.",
        },
        {
          q: "¿Cómo envío un video largo por WhatsApp?",
          a: "Comprímelo a 64 MB, o recórtalo a un clip más corto. También puedes enviarlo como documento, que WhatsApp permite hasta 2 GB.",
        },
        {
          q: "¿Por qué WhatsApp baja la calidad de mi video?",
          a: "Los videos enviados como medio se mantienen en 720p o 480p según tu conexión. Enviar el archivo como documento lo conserva tal cual.",
        },
        {
          q: "¿Cuál es el límite de tamaño de documentos en WhatsApp?",
          a: "2 GB para cualquier archivo enviado como documento.",
        },
      ],
      rows: {
        whatsappVideoFast: {
          appliesTo: "Video enviado como medio con conexión rápida",
        },
        whatsappVideoSlow: {
          appliesTo: "Video enviado como medio con conexión lenta",
        },
        whatsappDocument: {
          appliesTo: "Cualquier archivo enviado como documento",
        },
      },
      toolSlugs: ["compress-video-for-whatsapp", "compress-video-to-size"],
    },
    {
      slug: "gmail-attachment-size-limit",
      localSlug: "limite-de-adjuntos-en-gmail",
      platform: "Gmail",
      primaryKeyword: "límite de adjuntos en gmail",
      title: "Límite de adjuntos en Gmail: 25 MB por correo",
      h1: "Límite de adjuntos en Gmail",
      metaDescription:
        "Límite de adjuntos en Gmail: 25 MB por correo en cuentas personales. Los archivos más grandes se envían como enlaces de Google Drive. Con fuente y fecha.",
      shortAnswer:
        "El límite de adjuntos en Gmail es de 25 MB en un correo con una cuenta personal. Ese es el total de todos los adjuntos, y los archivos más grandes se envían como enlaces de Google Drive.",
      tips: [
        "Comprime el video a unos 18 MB con el compresor de video. El correo agrega sobrecarga de codificación, así que un archivo justo en 25 MB puede ser rechazado.",
        "Comprime las fotos antes de adjuntarlas. Unas pocas fotos del teléfono a tamaño completo pueden llenar los 25 MB.",
        "Comprime el PDF grande antes de adjuntarlo.",
        "Para archivos más grandes, deja que Gmail envíe un enlace de Google Drive en lugar de un adjunto.",
      ],
      faqs: [
        {
          q: "¿Cuál es el tamaño máximo de adjunto en Gmail?",
          a: "25 MB para todos los adjuntos de un correo en una cuenta personal de Gmail. Los archivos más grandes se envían como enlaces de Google Drive.",
        },
        {
          q: "¿El límite de Gmail es por archivo o por correo?",
          a: "Por correo. Los 25 MB son el total de todos los adjuntos del mensaje.",
        },
        {
          q: "¿Cómo envío un video de más de 25 MB en Gmail?",
          a: "Comprímelo a unos 18 MB con el compresor de video, o envíalo como enlace de Google Drive.",
        },
        {
          q: "¿Por qué Gmail dice que mi archivo de 20 MB es demasiado grande?",
          a: "Los adjuntos crecen cerca de un tercio al codificarse para correo, así que mantén el total bien por debajo de 25 MB.",
        },
      ],
      rows: {
        gmail: {
          appliesTo: "Todos los adjuntos de un mensaje, cuentas personales",
          note: "Los archivos más grandes se envían como enlaces de Google Drive.",
        },
      },
      toolSlugs: ["compress-video-to-size", "compress-image", "compress-pdf"],
    },
  ],
};

export default content;
