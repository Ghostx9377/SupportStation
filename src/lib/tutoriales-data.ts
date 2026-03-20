export type NivelDificultad = "Básico" | "Intermedio" | "Avanzado" | "Básico - Intermedio";
export type CategoriaTutorial =
  | "Software"
  | "Hardware"
  | "Redes"
  | "Sistemas operativos"
  | "Software / Hardware"
  | "Software / Rendimiento"
  | "Software / Almacenamiento"
  | "Software / Sistema Operativo";

export type Tutorial = {
  id: number;
  slug: string;
  title: string;
  intro: string;
  imageSrc: string;
  imageAlt: string;
  keywords: string[];
  categoria: CategoriaTutorial;
  dificultad: NivelDificultad;
  requisitosPrevios: string[];
  materiales: string[];
  pasos: string[];
  // Opcional: imagen por metodo (NO por cada linea de "pasos").
  // Ejemplo:
  // pasos: ["✅ Método 1...", "linea...", "✅ Método 2...", "linea..."]
  // pasosImagenes: ["/landing/metodo1.png", "/landing/metodo2.png"]
  // Si un metodo no lleva imagen, usa null:
  // pasosImagenes: ["/landing/metodo1.png", null]
  pasosImagenes?: (string | null)[];
  resultadoEsperado: string;
  problemasComunes: { problema: string; solucion: string }[];
  conclusion: string;
};

// ============================================================
// COMO EDITAR TUS TUTORIALES (UNO POR UNO)
// ============================================================
// Cada objeto del arreglo "tutorialesBase" es un tutorial.
//
// Campos principales:
// - id: numero unico (1..20). No repetir.
// - slug: identificador para URL. Debe ser unico y en minusculas.
//   Ejemplo: "formatear-usb-windows-10" => /tutoriales/formatear-usb-windows-10
// - title: titulo visible del tutorial.
// - intro: descripcion corta (resumen).
// - imageSrc: ruta de imagen. Guarda imagenes en /public/landing y usa:
//   "/landing/mi-imagen.png"
// - imageAlt: texto alternativo de accesibilidad.
// - keywords: palabras clave para el buscador (mejoran recomendaciones).
// - categoria: "Software" | "Hardware" | "Redes" | "Sistemas operativos" | "Software / Hardware"
// - dificultad: "Básico" | "Intermedio" | "Avanzado" | "Básico - Intermedio"
// - requisitosPrevios: lista de requisitos antes de iniciar.
// - materiales: herramientas o materiales necesarios.
// - pasos: pasos del tutorial.
// - pasosImagenes (opcional): imagen por metodo.
//   Indice 0 = Metodo 1, indice 1 = Metodo 2, etc.
//   Guarda archivos en /public/landing y referencia por ejemplo "/landing/metodo1.png"
// COMANDO / FORMATO LISTO PARA PEGAR EN CADA TUTORIAL:
// pasosImagenes: [
//   "/landing/metodo1.png", // Imagen del Metodo 1
//   "/landing/metodo2.png", // Imagen del Metodo 2
//   "/landing/metodo3.png", // Imagen del Metodo 3
//   null,                   // Metodo 4 sin imagen
//   null,                   // Metodo 5 sin imagen
// ],
// - resultadoEsperado: que deberia lograr el usuario.
// - problemasComunes: lista de problemas y su solucion.
// - conclusion: cierre del tutorial.
// ============================================================
const tutorialesBase: Tutorial[] = [
  {
    id: 1,
    slug: "barra-de-tareas-no-aparece",
    title: "Barra de tareas no aparece",
    intro: "Este tutorial explica paso a paso cómo recuperar la barra de tareas en Windows cuando desaparece, se oculta o deja de responder, utilizando soluciones sencillas y efectiva",
    imageSrc: "/landing/barradetareas.png",
    imageAlt: "Portada del tutorial: Barra de tareas no aparece",
    keywords: ["barra", "tareas", "windows", "no aparece", "escritorio", "soporte"],
    categoria: "Software / Hardware",
    dificultad: "Básico - Intermedio",
    requisitosPrevios: ["Computadora con Windows 10 o Windows 11", "Acceso al teclado (para usar combinaciones de teclas)"],
    materiales: ["Administrador de tareas", "Configuración de Windows"],
    pasos: ["✅ Método 1: Reiniciar el Explorador de Windows",
"Presiona Ctrl + Shift + Esc para abrir el Administrador de tareas.",
"Busca el proceso llamado 'Explorador de Windows'.",
"Haz clic derecho sobre él.",
"Selecciona 'Reiniciar'.",
"Esto suele hacer que la barra de tareas vuelva a aparecer.",

"✅ Método 2: Verificar si está en modo oculto",
"Presiona Windows + I para abrir Configuración.",
"Ve a Personalización → Barra de tareas.",
"Desactiva la opción 'Ocultar automáticamente la barra de tareas'.",

"✅ Método 3: Reiniciar el equipo",
"Presiona Ctrl + Alt + Supr.",
"Selecciona el icono de encendido.",
"Haz clic en Reiniciar.",
"Esto corrige errores temporales del sistema.",

"✅ Método 4: Ejecutar comando para reparar el sistema",
"Presiona Windows + R.",
"Escribe 'cmd'.",
"Presiona Ctrl + Shift + Enter para abrir como administrador.",
"Escribe el comando 'sfc /scannow'.",
"Espera a que termine el proceso.",

"✅ Método 5: Crear un nuevo usuario",
"Abre Configuración (Windows + I).",
"Ve a Cuentas → Familia y otros usuarios.",
"Agrega un nuevo usuario.",
"Inicia sesión con esa cuenta.",
"Si funciona, el problema era del perfil original."],
    pasosImagenes: ["/landing/admintareas.png", "/landing/conf.png", "/landing/sup.png","/landing/cmd.png","/landing/user.png"],
    resultadoEsperado: "La barra de tareas debería volver a aparecer y funcionar correctamente, permitiendo acceder al menú inicio, aplicaciones y notificaciones.",
    problemasComunes: [
      { 
        problema: "La barra sigue sin aparecer", 
        solucion: "Intenta iniciar en modo seguro y repetir los pasos." 
      },
      { 
        problema: "El Explorador de Windows no aparece en el administrador", 
        solucion: "Ejecuta manualmente desde 'Archivo → Ejecutar nueva tarea' y escribe explorer.exe." 
      },
      { 
        problema: "El sistema está muy lento o congelado", 
        solucion: "Espera unos minutos o reinicia el equipo." 
      }
    ],
        conclusion: "La desaparición de la barra de tareas es un problema común en Windows, generalmente causado por fallos temporales del sistema o del explorador. Siguiendo estos métodos, es posible solucionarlo de forma rápida sin necesidad de reinstalar el sistema operativo.",
  },
  { id: 2, slug: "computadora-muy-lenta-al-encender", 
    title: "Computadora muy lenta al encender", 
    intro: "Este tutorial explica cómo mejorar el rendimiento de una computadora que tarda demasiado en iniciar, aplicando soluciones relacionadas con programas de arranque, sistema y almacenamiento.", 
    imageSrc: "/landing/lenta.avif", 
    imageAlt: "Portada del tutorial: Computadora muy lenta al encender", 
    keywords: ["lenta", "encender", "inicio", "windows", "rendimiento", "soporte"], 
    categoria: "Software / Rendimiento", 
    dificultad: "Básico - Intermedio", 
    requisitosPrevios: ["Computadora con Windows","Acceso como administrador"], 
    materiales: ["Administrador de tareas","Configuración de Windows","Liberador de espacio"],  
    pasos: ["✅ Método 1: Deshabilitar programas de inicio",
"Presiona Ctrl + Shift + Esc para abrir el Administrador de tareas.",
"Ve a la pestaña 'Inicio'.",
"Deshabilita los programas innecesarios que se ejecutan al encender.",
"Reinicia el equipo para aplicar los cambios.",

"✅ Método 2: Liberar espacio en disco",
"Presiona Windows + R.",
"Escribe 'cleanmgr' y presiona Enter.",
"Selecciona el disco principal.",
"Marca archivos temporales y da clic en 'Aceptar' para eliminarlos.",

"✅ Método 3: Desfragmentar disco (si es HDD)",
"Busca 'Desfragmentar y optimizar unidades' en el buscador.",
"Selecciona el disco.",
"Haz clic en 'Optimizar'.",

"✅ Método 4: Desactivar efectos visuales",
"Presiona Windows + R.",
"Escribe 'sysdm.cpl' y presiona Enter.",
"Ve a 'Opciones avanzadas' > Rendimiento > Configuración.",
"Selecciona 'Ajustar para obtener el mejor rendimiento'.",

"✅ Método 5: Actualizar sistema",
"Abre Configuración (Windows + I).",
"Ve a Windows Update.",
"Busca e instala actualizaciones disponibles.",

"✅ Método 6: Revisar antivirus",
"Abre tu antivirus.",
"Realiza un análisis completo del sistema.",
"Elimina amenazas detectadas."], 
    resultadoEsperado: "La computadora debería iniciar más rápido y con mejor rendimiento general.", 
    problemasComunes: [{ 
      problema: "Sigue tardando mucho en encender", 
      solucion: "Revisar si el disco duro está dañado o considerar cambiar a SSD." 
    },
    { 
      problema: "Se congela al iniciar", 
      solucion: "Iniciar en modo seguro y deshabilitar más programas de arranque." 
    },
    { 
      problema: "El uso de disco está al 100%", 
      solucion: "Revisar procesos en el Administrador de tareas o actualizar controladores." 
    }], 
    conclusion: "Una computadora lenta al encender suele estar relacionada con demasiados programas de inicio, poco espacio en disco o problemas del sistema. Aplicando estos métodos, se puede mejorar significativamente el tiempo de arranque." },

  { id: 3, slug: "una-aplicacion-se-congelo-y-no-responde", 
    title: "Una aplicación se congeló y no responde", 
    intro: "Este tutorial explica cómo cerrar y recuperar aplicaciones que se han congelado en Windows, así como prevenir que vuelva a ocurrir.", 
    imageSrc: "/landing/congelada.png", 
    imageAlt: "Portada del tutorial: Una aplicación se congeló y no responde", 
    keywords: ["aplicacion", "congelada", "no responde", "programa", "error", "soporte"], 
    categoria: "Software / Rendimiento", 
    dificultad: "Básico - Intermedio", 
    requisitosPrevios: ["Computadora con Windows","Acceso al teclado"], 
    materiales: ["Administrador de tareas","Configuración de Windows"], 
    pasos: [
      "✅ Método 1: Forzar cierre desde el Administrador de tareas",
      "Presiona Ctrl + Shift + Esc para abrir el Administrador de tareas.",
      "Busca la aplicación que no responde.",
      "Selecciona la aplicación.",
      "Haz clic en 'Finalizar tarea'.",
      
      "✅ Método 2: Usar combinación de teclas",
      "Presiona Alt + F4 para intentar cerrar la aplicación.",
      "Si no funciona, intenta cambiar de ventana con Alt + Tab y cerrar desde ahí.",
      
      "✅ Método 3: Reiniciar el Explorador de Windows",
      "En el Administrador de tareas busca 'Explorador de Windows'.",
      "Haz clic derecho y selecciona 'Reiniciar'.",
      
      "✅ Método 4: Reiniciar el equipo",
      "Presiona Ctrl + Alt + Supr.",
      "Selecciona el icono de encendido.",
      "Haz clic en 'Reiniciar'.",
      
      "✅ Método 5: Actualizar o reinstalar la aplicación",
      "Abre la aplicación nuevamente.",
      "Busca actualizaciones dentro del programa.",
      "Si el problema continúa, desinstala y vuelve a instalar la aplicación.",
      
      "✅ Método 6: Revisar recursos del sistema",
      "Abre el Administrador de tareas.",
      "Verifica el uso de CPU, memoria y disco.",
      "Cierra otros programas si están consumiendo muchos recursos."
      ], 
    resultadoEsperado: "La aplicación debería cerrarse correctamente o volver a funcionar sin quedarse congelada.", 
    problemasComunes: [{ 
      problema: "No se puede cerrar la aplicación", 
      solucion: "Forzar el cierre desde el Administrador de tareas o reiniciar el equipo." 
    },
    { 
      problema: "La aplicación se congela constantemente", 
      solucion: "Actualizarla o reinstalarla completamente." 
    },
    { 
      problema: "El sistema se vuelve lento al congelarse", 
      solucion: "Cerrar otros programas y liberar memoria RAM." 
    }], 
      conclusion: "Cuando una aplicación se congela, generalmente se debe a falta de recursos o errores internos. Con estos métodos puedes solucionarlo rápidamente y evitar daños o pérdida de información." },


  { id: 4, slug: "falta-de-espacio-en-disco-duro-o-almacenamiento", 
    title: "Falta de espacio en disco duro o almacenamiento", 
    intro: "Este tutorial explica cómo liberar espacio en el disco duro en Windows eliminando archivos innecesarios, optimizando el almacenamiento y evitando que el problema vuelva a ocurrir.", 
    imageSrc: "/landing/espacio.png", 
    imageAlt: "Portada del tutorial: Falta de espacio en disco duro o almacenamiento", 
    keywords: ["espacio", "disco", "almacenamiento", "lleno", "windows", "soporte"], 
    categoria: "Software / Almacenamiento", 
    dificultad: "Básico - Intermedio", 
    requisitosPrevios: ["Computadora con Windows", "Aceso como administrador"], 
    materiales: ["Liberador de espacio en disco", "Configuración de almacenamiento","Explorador de archivos"], 
    pasos: [
      "✅ Método 1: Usar el liberador de espacio en disco",
      "Presiona Windows + R.",
      "Escribe 'cleanmgr' y presiona Enter.",
      "Selecciona el disco principal (generalmente C:).",
      "Marca archivos temporales, papelera y otros archivos innecesarios.",
      "Haz clic en 'Aceptar' para eliminarlos.",
      
      "✅ Método 2: Eliminar archivos grandes manualmente",
      "Abre el Explorador de archivos.",
      "Ve a 'Este equipo'.",
      "Busca archivos grandes en Descargas, Videos o Documentos.",
      "Elimina los que no necesites.",
      
      "✅ Método 3: Vaciar la papelera de reciclaje",
      "Haz clic derecho en la papelera de reciclaje.",
      "Selecciona 'Vaciar papelera de reciclaje'.",
      
      "✅ Método 4: Desinstalar programas innecesarios",
      "Presiona Windows + I para abrir Configuración.",
      "Ve a Aplicaciones.",
      "Selecciona programas que no uses.",
      "Haz clic en 'Desinstalar'.",
      
      "✅ Método 5: Activar el sensor de almacenamiento",
      "Abre Configuración (Windows + I).",
      "Ve a Sistema > Almacenamiento.",
      "Activa 'Sensor de almacenamiento' para limpiar automáticamente.",
      
      "✅ Método 6: Mover archivos a otro almacenamiento",
      "Conecta un USB o disco externo.",
      "Mueve archivos pesados como videos o juegos.",
      "También puedes usar almacenamiento en la nube."
      ],
    resultadoEsperado: "El espacio disponible en el disco debería aumentar, permitiendo que el sistema funcione de manera más fluida.", 
    problemasComunes: [
      { 
        problema: "El disco sigue lleno después de limpiar", 
        solucion: "Buscar archivos ocultos o usar herramientas más avanzadas de limpieza." 
      },
      { 
        problema: "No se pueden eliminar algunos archivos", 
        solucion: "Cerrar programas en uso o reiniciar el equipo." 
      },
      { 
        problema: "El espacio se llena rápidamente otra vez", 
        solucion: "Activar el sensor de almacenamiento o revisar descargas automáticas." 
      }
    ], 
      conclusion: "La falta de espacio en disco es un problema común que puede afectar el rendimiento del sistema. Con estas acciones, puedes liberar almacenamiento y mantener tu equipo funcionando correctamente." },

  { id: 5, slug: "el-explorador-de-archivos-se-quedo-pasmado", 
    title: "El explorador de archivos se quedó pasmado", 
    intro: "Este tutorial explica cómo solucionar problemas cuando el Explorador de archivos de Windows se congela, deja de responder o funciona de manera lenta.", 
    imageSrc: "/landing/explorador.png", 
    imageAlt: "Portada del tutorial: El explorador de archivos se quedó pasmado", 
    keywords: ["explorador", "archivos", "congelado", "windows", "error", "soporte"], 
    categoria: "Software / Sistema Operativo", 
    dificultad: "Básico - Intermedio", 
    requisitosPrevios: ["Computadora con Windows","Acceso al teclado"], 
    materiales: ["Administrador de tareas","Configuración de Windows","Símbolo del sistema"], 
    pasos: [
      "✅ Método 1: Reiniciar el Explorador de Windows",
      "Presiona Ctrl + Shift + Esc para abrir el Administrador de tareas.",
      "Busca el proceso 'Explorador de Windows'.",
      "Haz clic derecho y selecciona 'Reiniciar'.",
      
      "✅ Método 2: Cerrar ventanas abiertas",
      "Cierra todas las ventanas del explorador.",
      "Vuelve a abrir el explorador desde el menú inicio.",
      
      "✅ Método 3: Limpiar historial del explorador",
      "Abre el Explorador de archivos.",
      "Haz clic en 'Opciones' o 'Opciones de carpeta'.",
      "En la sección de privacidad, haz clic en 'Borrar'.",
      
      "✅ Método 4: Reiniciar el equipo",
      "Presiona Ctrl + Alt + Supr.",
      "Selecciona el icono de encendido.",
      "Haz clic en 'Reiniciar'.",
      
      "✅ Método 5: Ejecutar comprobación del sistema",
      "Presiona Windows + R.",
      "Escribe 'cmd'.",
      "Ejecuta como administrador.",
      "Escribe 'sfc /scannow' y presiona Enter.",
      "Espera a que termine el proceso.",
      
      "✅ Método 6: Revisar archivos dañados o discos",
      "Abre 'Este equipo'.",
      "Haz clic derecho en el disco principal.",
      "Selecciona 'Propiedades'.",
      "Ve a 'Herramientas' y ejecuta la comprobación de errores."
      ],
    resultadoEsperado: "El explorador de archivos debería volver a funcionar correctamente sin congelarse ni quedarse pasmado.", 
    problemasComunes: [
      { 
        problema: "El explorador se sigue congelando", 
        solucion: "Reiniciar el equipo o verificar si hay actualizaciones de Windows." 
      },
      { 
        problema: "No abre ninguna carpeta", 
        solucion: "Reiniciar el proceso explorer.exe desde el Administrador de tareas." 
      },
      { 
        problema: "El sistema está muy lento", 
        solucion: "Cerrar programas en segundo plano o liberar memoria RAM." 
      }
    ], 
      conclusion: "El Explorador de archivos puede fallar por errores temporales, archivos dañados o exceso de uso de recursos. Aplicando estos métodos, puedes restaurar su funcionamiento sin necesidad de soluciones complejas." },

      { 
        id: 6,
        slug: "uso-de-cpu-y-memoria-al-100",
        title: "Uso de CPU y memoria al 100%",
        intro: "Este tutorial explica cómo solucionar el alto consumo de CPU y memoria en Windows, mejorando el rendimiento del sistema.",
        imageSrc: "/landing/memo100.png",
        imageAlt: "Portada del tutorial: Uso de CPU y memoria al 100%",
        keywords: ["cpu", "memoria", "100", "alto uso", "rendimiento", "soporte"],
        categoria: "Software / Hardware",
        dificultad: "Básico - Intermedio",
        requisitosPrevios: ["Computadora con Windows"],
        materiales: ["Administrador de tareas", "Configuración de Windows", "Antivirus"],
        
        pasos: [
          "✅ Método 1: Identificar procesos que consumen recursos",
          "Presiona Ctrl + Shift + Esc para abrir el Administrador de tareas.",
          "Ve a la pestaña 'Procesos'.",
          "Ordena por CPU o Memoria.",
          "Identifica programas que consumen muchos recursos.",
      
          "✅ Método 2: Cerrar programas innecesarios",
          "Selecciona el programa que consume muchos recursos.",
          "Haz clic en 'Finalizar tarea'.",
      
          "✅ Método 3: Deshabilitar programas de inicio",
          "Ve a la pestaña 'Inicio' en el Administrador de tareas.",
          "Deshabilita programas innecesarios.",
          "Reinicia el equipo.",
      
          "✅ Método 4: Buscar virus o malware",
          "Abre tu antivirus.",
          "Realiza un análisis completo del sistema.",
          "Elimina amenazas detectadas.",
      
          "✅ Método 5: Actualizar sistema y controladores",
          "Presiona Windows + I para abrir Configuración.",
          "Ve a Windows Update.",
          "Instala actualizaciones disponibles.",
      
          "✅ Método 6: Reiniciar el equipo",
          "Presiona Ctrl + Alt + Supr.",
          "Selecciona el icono de encendido.",
          "Haz clic en 'Reiniciar'."
        ],
      
        resultadoEsperado: "El uso de CPU y memoria debería disminuir, mejorando el rendimiento del sistema.",
      
        problemasComunes: [
          { 
            problema: "El uso sigue al 100%", 
            solucion: "Revisar procesos ocultos o considerar un análisis más profundo de malware." 
          },
          { 
            problema: "El equipo sigue lento", 
            solucion: "Ampliar la memoria RAM o cambiar a un disco SSD." 
          },
          { 
            problema: "El consumo sube sin razón aparente", 
            solucion: "Actualizar controladores o revisar servicios en segundo plano." 
          }
        ],
      
        conclusion: "El alto uso de CPU y memoria suele deberse a procesos en segundo plano o falta de optimización. Aplicando estos métodos, se puede mejorar significativamente el rendimiento del equipo."
      },
      { 
        id: 7,
        slug: "el-wi-fi-se-desconecta-constantemente-o-no-conecta-automaticamente",
        title: "El Wi-Fi se desconecta constantemente o no conecta automáticamente",
        intro: "Este tutorial explica cómo solucionar problemas de conexión Wi-Fi inestable o fallos al conectarse automáticamente en Windows.",
        imageSrc: "/landing/wifi.png",
        imageAlt: "Portada del tutorial: El Wi-Fi se desconecta constantemente o no conecta automáticamente",
        keywords: ["wifi", "wi-fi", "desconecta", "internet", "red", "soporte"],
        categoria: "Software / Hardware",
        dificultad: "Básico - Intermedio",
        requisitosPrevios: ["Computadora con Windows"],
        materiales: ["Configuración de red", "Administrador de dispositivos", "Router"],
        
        pasos: [
          "✅ Método 1: Reiniciar router y equipo",
          "Apaga el router y espera 30 segundos.",
          "Enciéndelo nuevamente.",
          "Reinicia tu computadora.",
      
          "✅ Método 2: Olvidar y reconectar red Wi-Fi",
          "Presiona Windows + I para abrir Configuración.",
          "Ve a Red e Internet > Wi-Fi.",
          "Selecciona 'Administrar redes conocidas'.",
          "Elige tu red y haz clic en 'Olvidar'.",
          "Vuelve a conectarte ingresando la contraseña.",
      
          "✅ Método 3: Activar conexión automática",
          "Haz clic en el icono de Wi-Fi.",
          "Selecciona tu red.",
          "Marca la opción 'Conectar automáticamente'.",
      
          "✅ Método 4: Actualizar controlador de red",
          "Presiona Windows + X y abre el Administrador de dispositivos.",
          "Expande 'Adaptadores de red'.",
          "Haz clic derecho en tu adaptador Wi-Fi.",
          "Selecciona 'Actualizar controlador'.",
      
          "✅ Método 5: Restablecer configuración de red",
          "Abre Configuración (Windows + I).",
          "Ve a Red e Internet.",
          "Selecciona 'Restablecimiento de red'.",
          "Confirma y reinicia el equipo.",
      
          "✅ Método 6: Verificar modo de ahorro de energía",
          "En el Administrador de dispositivos, abre propiedades del adaptador Wi-Fi.",
          "Ve a la pestaña 'Administración de energía'.",
          "Desactiva la opción que permite apagar el dispositivo para ahorrar energía."
        ],
      
        resultadoEsperado: "La conexión Wi-Fi debería mantenerse estable y conectarse automáticamente sin interrupciones.",
      
        problemasComunes: [
          { 
            problema: "El Wi-Fi sigue desconectándose", 
            solucion: "Acercarse al router o verificar interferencias." 
          },
          { 
            problema: "No aparece ninguna red", 
            solucion: "Revisar si el adaptador Wi-Fi está activado." 
          },
          { 
            problema: "No se conecta automáticamente", 
            solucion: "Revisar la opción de conexión automática o eliminar y volver a agregar la red." 
          }
        ],
      
        conclusion: "Los problemas de Wi-Fi suelen estar relacionados con configuración de red, controladores o interferencias. Aplicando estos métodos, se puede lograr una conexión más estable."
      },
      { 
        id: 8,
        slug: "el-bluetooth-no-detecta-dispositivos",
        title: "El Bluetooth no detecta dispositivos",
        intro: "Este tutorial explica cómo solucionar problemas cuando el Bluetooth no encuentra o no detecta dispositivos en Windows.",
        imageSrc: "/landing/blu.png",
        imageAlt: "Portada del tutorial: El Bluetooth no detecta dispositivos",
        keywords: ["bluetooth", "no detecta", "dispositivos", "emparejar", "windows", "soporte"],
        categoria: "Software / Hardware",
        dificultad: "Básico - Intermedio",
        requisitosPrevios: ["Computadora con Windows"],
        materiales: ["Configuración de Windows", "Administrador de dispositivos", "Dispositivo Bluetooth"],
        
        pasos: [
          "✅ Método 1: Activar y desactivar Bluetooth",
          "Presiona Windows + I para abrir Configuración.",
          "Ve a Dispositivos > Bluetooth.",
          "Apaga el Bluetooth y vuelve a encenderlo.",
      
          "✅ Método 2: Verificar que el dispositivo esté en modo visible",
          "Enciende el dispositivo Bluetooth.",
          "Activa el modo de emparejamiento o visible.",
          "Acércalo a la computadora.",
      
          "✅ Método 3: Reiniciar el equipo",
          "Presiona Ctrl + Alt + Supr.",
          "Selecciona el icono de encendido.",
          "Haz clic en 'Reiniciar'.",
      
          "✅ Método 4: Quitar y volver a agregar dispositivo",
          "Abre Configuración (Windows + I).",
          "Ve a Bluetooth y dispositivos.",
          "Selecciona el dispositivo vinculado.",
          "Haz clic en 'Quitar dispositivo'.",
          "Vuelve a agregarlo desde 'Agregar dispositivo'.",
      
          "✅ Método 5: Actualizar controlador Bluetooth",
          "Presiona Windows + X y abre el Administrador de dispositivos.",
          "Expande 'Bluetooth'.",
          "Haz clic derecho en el adaptador.",
          "Selecciona 'Actualizar controlador'.",
      
          "✅ Método 6: Ejecutar solucionador de problemas",
          "Abre Configuración (Windows + I).",
          "Ve a Sistema > Solucionar problemas.",
          "Ejecuta el solucionador de Bluetooth."
        ],
      
        resultadoEsperado: "El dispositivo Bluetooth debería detectarse correctamente y poder emparejarse sin problemas.",
      
        problemasComunes: [
          { 
            problema: "No aparece ningún dispositivo", 
            solucion: "Verificar que el Bluetooth esté activado y el dispositivo en modo visible." 
          },
          { 
            problema: "No se puede emparejar", 
            solucion: "Eliminar el dispositivo y volver a agregarlo." 
          },
          { 
            problema: "Bluetooth no funciona en absoluto", 
            solucion: "Actualizar o reinstalar el controlador desde el Administrador de dispositivos." 
          }
        ],
      
        conclusion: "Los problemas de Bluetooth suelen deberse a configuración, controladores o visibilidad del dispositivo. Siguiendo estos pasos, es posible restablecer su funcionamiento correctamente."
      },
      { 
        id: 9,
        slug: "descargas-muy-lentas-de-la-nada",
        title: "Descargas muy lentas de la nada",
        intro: "Este tutorial explica cómo solucionar problemas de descargas lentas en Windows, mejorando la velocidad de Internet y el rendimiento de red.",
        imageSrc: "/landing/lento.png",
        imageAlt: "Portada del tutorial: Descargas muy lentas de la nada",
        keywords: ["descargas", "lentas", "internet", "red", "velocidad", "soporte"],
        categoria: "Software / Hardware",
        dificultad: "Básico - Intermedio",
        requisitosPrevios: ["Computadora con Windows", "Conexión a Internet"],
        materiales: ["Configuración de red", "Router", "Administrador de tareas"],
        
        pasos: [
          "✅ Método 1: Reiniciar router y equipo",
          "Apaga el router y espera 30 segundos.",
          "Enciéndelo nuevamente.",
          "Reinicia tu computadora.",
      
          "✅ Método 2: Verificar uso de red",
          "Presiona Ctrl + Shift + Esc para abrir el Administrador de tareas.",
          "Ve a la pestaña 'Rendimiento' o 'Procesos'.",
          "Identifica aplicaciones que consumen Internet.",
          "Cierra programas innecesarios.",
      
          "✅ Método 3: Cambiar de red o usar cable",
          "Si estás en Wi-Fi, acércate al router.",
          "Conecta un cable Ethernet si es posible.",
          "Prueba la velocidad nuevamente.",
      
          "✅ Método 4: Desactivar actualizaciones en segundo plano",
          "Presiona Windows + I para abrir Configuración.",
          "Ve a Windows Update.",
          "Pausa actualizaciones temporalmente.",
      
          "✅ Método 5: Restablecer configuración de red",
          "Abre Configuración (Windows + I).",
          "Ve a Red e Internet.",
          "Selecciona 'Restablecimiento de red'.",
          "Reinicia el equipo.",
      
          "✅ Método 6: Revisar navegador o servidor",
          "Prueba descargar desde otro navegador.",
          "Verifica si el servidor de descarga está lento.",
          "Intenta en otro sitio o momento."
        ],
      
        resultadoEsperado: "Las descargas deberían realizarse a mayor velocidad y de forma estable.",
      
        problemasComunes: [
          { 
            problema: "Las descargas siguen lentas", 
            solucion: "Verificar la velocidad contratada con el proveedor de Internet." 
          },
          { 
            problema: "Solo un programa descarga lento", 
            solucion: "Revisar configuración del programa o cambiar de servidor de descarga." 
          },
          { 
            problema: "Internet funciona lento en general", 
            solucion: "Reiniciar router o contactar al proveedor de Internet." 
          }
        ],
      
        conclusion: "Las descargas lentas pueden deberse a problemas de red, configuración o servidores. Con estos métodos se puede mejorar significativamente la velocidad de descarga."
      },
      { 
        id: 10,
        slug: "la-pantalla-se-ve-estirada-o-borrosa",
        title: "La pantalla se ve estirada o borrosa",
        intro: "Este tutorial explica cómo solucionar problemas de resolución y calidad de imagen cuando la pantalla se ve estirada, borrosa o con mala definición en Windows.",
        imageSrc: "/landing/borrosa.png",
        imageAlt: "Portada del tutorial: La pantalla se ve estirada o borrosa",
        keywords: ["pantalla", "borrosa", "estirada", "resolucion", "video", "soporte"],
        categoria: "Software / Hardware",
        dificultad: "Básico - Intermedio",
        requisitosPrevios: ["Computadora con Windows"],
        materiales: ["Configuración de pantalla", "Controladores de video", "Monitor"],
        
        pasos: [
          "✅ Método 1: Ajustar la resolución de pantalla",
          "Haz clic derecho en el escritorio.",
          "Selecciona 'Configuración de pantalla'.",
          "Busca la opción 'Resolución de pantalla'.",
          "Selecciona la resolución recomendada.",
          "Aplica los cambios.",
      
          "✅ Método 2: Ajustar escala y diseño",
          "En Configuración de pantalla, busca 'Escala y distribución'.",
          "Selecciona un porcentaje recomendado (100% o 125%).",
      
          "✅ Método 3: Actualizar controladores de video",
          "Presiona Windows + X y abre el Administrador de dispositivos.",
          "Expande 'Adaptadores de pantalla'.",
          "Haz clic derecho en tu tarjeta gráfica.",
          "Selecciona 'Actualizar controlador'.",
      
          "✅ Método 4: Reiniciar el equipo",
          "Presiona Ctrl + Alt + Supr.",
          "Selecciona el icono de encendido.",
          "Haz clic en 'Reiniciar'.",
      
          "✅ Método 5: Revisar cable y monitor",
          "Verifica que el cable HDMI o VGA esté bien conectado.",
          "Prueba con otro cable si es posible.",
          "Asegúrate de que el monitor esté configurado correctamente.",
      
          "✅ Método 6: Ajustar configuración del monitor",
          "Usa los botones físicos del monitor.",
          "Busca opciones de 'Auto ajuste' o 'Restablecer'.",
          "Aplica los cambios."
        ],
      
        resultadoEsperado: "La pantalla debería verse correctamente, con buena resolución y sin distorsiones.",
      
        problemasComunes: [
          { 
            problema: "La pantalla sigue borrosa", 
            solucion: "Verificar que se esté usando la resolución nativa del monitor." 
          },
          { 
            problema: "No aparecen resoluciones correctas", 
            solucion: "Actualizar o reinstalar el controlador de video." 
          },
          { 
            problema: "La imagen sigue estirada", 
            solucion: "Revisar configuración del monitor o cambiar el cable de conexión." 
          }
        ],
      
        conclusion: "Los problemas de pantalla suelen estar relacionados con la resolución, controladores o conexiones físicas. Siguiendo estos pasos, se puede recuperar la calidad de imagen correctamente."
      },
      { 
        id: 11,
        slug: "no-hay-sonido-en-los-audifonos-o-bocinas",
        title: "No hay sonido en los audífonos o bocinas",
        intro: "Este tutorial explica cómo solucionar problemas de audio en Windows cuando no se escucha sonido en audífonos o bocinas.",
        imageSrc: "/landing/sonido.png",
        imageAlt: "Portada del tutorial: No hay sonido en los audífonos o bocinas",
        keywords: ["sonido", "audio", "audifonos", "bocinas", "windows", "soporte"],
        categoria: "Software / Hardware",
        dificultad: "Básico - Intermedio",
        requisitosPrevios: ["Computadora con Windows"],
        materiales: ["Configuración de sonido", "Administrador de dispositivos", "Audífonos o bocinas"],
        
        pasos: [
          "✅ Método 1: Verificar volumen y dispositivo de salida",
          "Haz clic en el icono de sonido en la barra de tareas.",
          "Asegúrate de que el volumen no esté en silencio.",
          "Selecciona el dispositivo de salida correcto.",
      
          "✅ Método 2: Probar audífonos o bocinas",
          "Desconecta y vuelve a conectar el dispositivo.",
          "Prueba en otro puerto.",
          "Verifica que funcionen en otro dispositivo.",
      
          "✅ Método 3: Ejecutar solucionador de problemas",
          "Presiona Windows + I para abrir Configuración.",
          "Ve a Sistema > Sonido.",
          "Ejecuta el solucionador de problemas de audio.",
      
          "✅ Método 4: Reiniciar el equipo",
          "Presiona Ctrl + Alt + Supr.",
          "Selecciona el icono de encendido.",
          "Haz clic en 'Reiniciar'.",
      
          "✅ Método 5: Actualizar controlador de audio",
          "Presiona Windows + X y abre el Administrador de dispositivos.",
          "Expande 'Controladoras de sonido'.",
          "Haz clic derecho en el dispositivo.",
          "Selecciona 'Actualizar controlador'.",
      
          "✅ Método 6: Revisar servicios de audio",
          "Presiona Windows + R.",
          "Escribe 'services.msc' y presiona Enter.",
          "Busca 'Windows Audio'.",
          "Asegúrate de que esté en ejecución."
        ],
      
        resultadoEsperado: "El sonido debería reproducirse correctamente en los audífonos o bocinas.",
      
        problemasComunes: [
          { 
            problema: "No se escucha nada", 
            solucion: "Verificar volumen y dispositivo de salida seleccionado." 
          },
          { 
            problema: "El dispositivo no aparece", 
            solucion: "Revisar conexión o reinstalar controladores de audio." 
          },
          { 
            problema: "El audio se escucha mal o con interferencia", 
            solucion: "Probar con otros audífonos o revisar el puerto de conexión." 
          }
        ],
      
        conclusion: "Los problemas de audio suelen deberse a configuración incorrecta, controladores o fallas físicas. Siguiendo estos pasos, es posible recuperar el sonido del sistema."
      },
      { 
        id: 12,
        slug: "la-pantalla-se-apaga-muy-rapido-al-dejar-de-usarla",
        title: "La pantalla se apaga muy rápido al dejar de usarla",
        intro: "Este tutorial explica cómo ajustar la configuración de energía en Windows cuando la pantalla se apaga demasiado rápido.",
        imageSrc: "/landing/suspe.png",
        imageAlt: "Portada del tutorial: La pantalla se apaga muy rápido al dejar de usarla",
        keywords: ["pantalla", "apaga", "energia", "suspension", "windows", "soporte"],
        categoria: "Software / Hardware",
        dificultad: "Básico - Intermedio",
        requisitosPrevios: ["Computadora con Windows"],
        materiales: ["Configuración de energía", "Panel de control"],
        
        pasos: [
          "✅ Método 1: Ajustar tiempo de apagado de pantalla",
          "Presiona Windows + I para abrir Configuración.",
          "Ve a Sistema > Energía y suspensión.",
          "Cambia el tiempo en 'Pantalla' a un valor mayor.",
      
          "✅ Método 2: Configurar suspensión del equipo",
          "En la misma sección, ajusta el tiempo de 'Suspender'.",
          "Selecciona un tiempo más largo o 'Nunca'.",
      
          "✅ Método 3: Usar opciones avanzadas de energía",
          "Presiona Windows + R.",
          "Escribe 'control' y presiona Enter.",
          "Ve a Opciones de energía.",
          "Selecciona 'Cambiar la configuración del plan'.",
          "Ajusta los tiempos según tu preferencia.",
      
          "✅ Método 4: Desactivar protector de pantalla",
          "Presiona Windows + R.",
          "Escribe 'control desk.cpl,,@screensaver' y presiona Enter.",
          "Selecciona 'Ninguno' como protector de pantalla.",
      
          "✅ Método 5: Reiniciar el equipo",
          "Presiona Ctrl + Alt + Supr.",
          "Selecciona el icono de encendido.",
          "Haz clic en 'Reiniciar'.",
      
          "✅ Método 6: Revisar configuración del fabricante",
          "Si es laptop, abre el software del fabricante.",
          "Revisa configuraciones de ahorro de energía adicionales."
        ],
      
        resultadoEsperado: "La pantalla debería permanecer encendida el tiempo configurado sin apagarse rápidamente.",
      
        problemasComunes: [
          { 
            problema: "La pantalla sigue apagándose rápido", 
            solucion: "Verificar configuraciones avanzadas de energía o perfiles activos." 
          },
          { 
            problema: "Los cambios no se guardan", 
            solucion: "Ejecutar como administrador o revisar políticas del sistema." 
          },
          { 
            problema: "Se apaga incluso en uso", 
            solucion: "Actualizar controladores o revisar sensores de energía." 
          }
        ],
      
        conclusion: "Este problema suele estar relacionado con configuraciones de energía mal ajustadas. Con estos pasos, puedes controlar correctamente el tiempo de apagado de la pantalla."
      },
      { 
        id: 13,
        slug: "windows-update-se-quedo-atascado-descargando",
        title: "Windows Update se quedó atascado descargando",
        intro: "Este tutorial explica cómo solucionar cuando Windows Update se queda atascado descargando o instalando actualizaciones.",
        imageSrc: "/landing/update.png",
        imageAlt: "Portada del tutorial: Windows Update se quedó atascado descargando",
        keywords: ["windows update", "atascado", "actualizacion", "descargando", "windows", "soporte"],
        categoria: "Software / Hardware",
        dificultad: "Básico - Intermedio",
        requisitosPrevios: ["Computadora con Windows", "Conexión a Internet"],
        materiales: ["Configuración de Windows", "Símbolo del sistema", "Servicios del sistema"],
        
        pasos: [
          "✅ Método 1: Reiniciar el equipo",
          "Presiona Ctrl + Alt + Supr.",
          "Selecciona el icono de encendido.",
          "Haz clic en 'Reiniciar'.",
      
          "✅ Método 2: Pausar y reanudar actualizaciones",
          "Presiona Windows + I para abrir Configuración.",
          "Ve a Windows Update.",
          "Pausa las actualizaciones por unos minutos.",
          "Reanúdalas nuevamente.",
      
          "✅ Método 3: Ejecutar solucionador de problemas",
          "Abre Configuración (Windows + I).",
          "Ve a Sistema > Solucionar problemas.",
          "Ejecuta el solucionador de Windows Update.",
      
          "✅ Método 4: Reiniciar servicios de Windows Update",
          "Presiona Windows + R.",
          "Escribe 'services.msc' y presiona Enter.",
          "Busca 'Windows Update'.",
          "Haz clic derecho y selecciona 'Reiniciar'.",
      
          "✅ Método 5: Borrar caché de actualizaciones",
          "Presiona Windows + R.",
          "Escribe 'cmd' y ejecuta como administrador.",
          "Detén el servicio con 'net stop wuauserv'.",
          "Ve a C:\\Windows\\SoftwareDistribution y elimina su contenido.",
          "Inicia el servicio con 'net start wuauserv'.",
      
          "✅ Método 6: Verificar conexión a Internet",
          "Asegúrate de tener conexión estable.",
          "Evita redes públicas o inestables."
        ],
      
        resultadoEsperado: "Windows Update debería continuar descargando e instalando actualizaciones correctamente.",
      
        problemasComunes: [
          { 
            problema: "La descarga sigue atascada", 
            solucion: "Borrar caché de actualizaciones y reiniciar servicios." 
          },
          { 
            problema: "Error al actualizar", 
            solucion: "Ejecutar el solucionador de problemas de Windows Update." 
          },
          { 
            problema: "Se detiene constantemente", 
            solucion: "Verificar conexión a Internet o espacio en disco." 
          }
        ],
      
        conclusion: "Los problemas con Windows Update suelen deberse a errores en servicios, caché o conexión. Con estos métodos, se puede restablecer su funcionamiento correctamente."
      },  
      { 
        id: 14,
        slug: "un-programa-no-se-deja-desinstalar",
        title: "Un programa no se deja desinstalar",
        intro: "Este tutorial explica cómo eliminar programas que no se dejan desinstalar en Windows utilizando diferentes métodos.",
        imageSrc: "/landing/desinstala.png",
        imageAlt: "Portada del tutorial: Un programa no se deja desinstalar",
        keywords: ["desinstalar", "programa", "software", "error", "windows", "soporte"],
        categoria: "Software / Hardware",
        dificultad: "Básico - Intermedio",
        requisitosPrevios: ["Computadora con Windows"],
        materiales: ["Configuración de Windows", "Panel de control", "Administrador de tareas"],
        
        pasos: [
          "✅ Método 1: Desinstalar desde Configuración",
          "Presiona Windows + I para abrir Configuración.",
          "Ve a Aplicaciones.",
          "Selecciona el programa.",
          "Haz clic en 'Desinstalar'.",
      
          "✅ Método 2: Usar Panel de control",
          "Presiona Windows + R.",
          "Escribe 'control' y presiona Enter.",
          "Ve a Programas > Programas y características.",
          "Selecciona el programa.",
          "Haz clic en 'Desinstalar'.",
      
          "✅ Método 3: Cerrar el programa antes de desinstalar",
          "Presiona Ctrl + Shift + Esc.",
          "Busca el programa en ejecución.",
          "Haz clic en 'Finalizar tarea'.",
          "Intenta desinstalar nuevamente.",
      
          "✅ Método 4: Reiniciar el equipo",
          "Presiona Ctrl + Alt + Supr.",
          "Selecciona el icono de encendido.",
          "Haz clic en 'Reiniciar'.",
      
          "✅ Método 5: Usar modo seguro",
          "Reinicia el equipo en modo seguro.",
          "Intenta desinstalar el programa desde ahí.",
      
          "✅ Método 6: Usar herramienta de desinstalación",
          "Descarga una herramienta de desinstalación.",
          "Ejecuta el programa como administrador.",
          "Elimina el software completamente."
        ],
      
        resultadoEsperado: "El programa debería eliminarse completamente del sistema.",
      
        problemasComunes: [
          { 
            problema: "No aparece en la lista de programas", 
            solucion: "Buscar el desinstalador en la carpeta del programa." 
          },
          { 
            problema: "Aparece un error al desinstalar", 
            solucion: "Cerrar procesos relacionados o usar modo seguro." 
          },
          { 
            problema: "Quedan archivos después de desinstalar", 
            solucion: "Eliminar manualmente carpetas residuales o usar software especializado." 
          }
        ],
      
        conclusion: "Cuando un programa no se deja desinstalar, puede deberse a procesos activos o errores del sistema. Con estos métodos, se puede eliminar completamente el software."
      },  
      { 
        id: 15,
        slug: "juegos-con-tirones-o-bajos-fps-repentinos",
        title: "Juegos con tirones o bajos FPS repentinos",
        intro: "Este tutorial explica cómo solucionar problemas de rendimiento en juegos cuando hay tirones o caídas repentinas de FPS en Windows.",
        imageSrc: "/landing/fps.png",
        imageAlt: "Portada del tutorial: Juegos con tirones o bajos FPS repentinos",
        keywords: ["juegos", "fps", "tirones", "lag", "rendimiento", "soporte"],
        categoria: "Software / Hardware",
        dificultad: "Básico - Intermedio",
        requisitosPrevios: ["Computadora con Windows"],
        materiales: ["Configuración de sistema", "Controladores de video", "Administrador de tareas"],
        
        pasos: [
          "✅ Método 1: Cerrar programas en segundo plano",
          "Presiona Ctrl + Shift + Esc para abrir el Administrador de tareas.",
          "Identifica programas que consumen recursos.",
          "Haz clic en 'Finalizar tarea' en los innecesarios.",
      
          "✅ Método 2: Ajustar gráficos del juego",
          "Abre el juego.",
          "Ve a configuración gráfica.",
          "Reduce calidad, sombras y resolución.",
          "Aplica los cambios.",
      
          "✅ Método 3: Actualizar controladores de video",
          "Presiona Windows + X y abre el Administrador de dispositivos.",
          "Expande 'Adaptadores de pantalla'.",
          "Actualiza el controlador de la GPU.",
      
          "✅ Método 4: Activar modo alto rendimiento",
          "Presiona Windows + I.",
          "Ve a Sistema > Energía.",
          "Selecciona modo 'Alto rendimiento'.",
      
          "✅ Método 5: Verificar temperatura",
          "Revisa que el equipo no esté sobrecalentado.",
          "Limpia ventiladores si es necesario.",
          "Evita bloquear salidas de aire.",
      
          "✅ Método 6: Reiniciar el equipo",
          "Presiona Ctrl + Alt + Supr.",
          "Selecciona el icono de encendido.",
          "Haz clic en 'Reiniciar'."
        ],
      
        resultadoEsperado: "Los juegos deberían correr de manera más fluida, sin tirones ni caídas bruscas de FPS.",
      
        problemasComunes: [
          { 
            problema: "Los FPS siguen bajos", 
            solucion: "Reducir aún más la calidad gráfica o verificar requisitos del juego." 
          },
          { 
            problema: "El juego se congela o se cierra", 
            solucion: "Actualizar drivers o verificar integridad del juego." 
          },
          { 
            problema: "El rendimiento empeora con el tiempo", 
            solucion: "Revisar temperatura o limpiar el sistema de polvo." 
          }
        ],
      
        conclusion: "Los problemas de FPS suelen estar relacionados con hardware, configuración o procesos en segundo plano. Con estos métodos, se puede mejorar notablemente el rendimiento en juegos."
      },
      { 
        id: 16,
        slug: "pantalla-con-colores-extranos-o-lavados-al-jugar",
        title: "Pantalla con colores extraños o lavados al jugar",
        intro: "Este tutorial explica cómo solucionar problemas de colores extraños, apagados o lavados en la pantalla al jugar en Windows.",
        imageSrc: "/landing/hdr.png",
        imageAlt: "Portada del tutorial: Pantalla con colores extraños o lavados al jugar",
        keywords: ["pantalla", "colores", "lavados", "jugar", "video", "soporte"],
        categoria: "Software / Hardware",
        dificultad: "Básico - Intermedio",
        requisitosPrevios: ["Computadora con Windows"],
        materiales: ["Configuración de pantalla", "Controladores de video", "Monitor"],
        
        pasos: [
          "✅ Método 1: Ajustar configuración de color en Windows",
          "Haz clic derecho en el escritorio.",
          "Selecciona 'Configuración de pantalla'.",
          "Ve a 'Configuración avanzada de pantalla'.",
          "Revisa que el formato de color sea el correcto.",
      
          "✅ Método 2: Revisar configuración del juego",
          "Abre el juego.",
          "Ve a configuración gráfica.",
          "Desactiva HDR si está activado.",
          "Ajusta brillo, contraste y gamma.",
      
          "✅ Método 3: Actualizar controladores de video",
          "Presiona Windows + X y abre el Administrador de dispositivos.",
          "Expande 'Adaptadores de pantalla'.",
          "Actualiza el controlador de la GPU.",
      
          "✅ Método 4: Configurar panel de la tarjeta gráfica",
          "Abre el panel de control de la GPU (NVIDIA/AMD).",
          "Restablece configuración de color a valores predeterminados.",
          "Asegúrate de usar rango completo (Full RGB).",
      
          "✅ Método 5: Revisar cable y monitor",
          "Verifica que el cable esté bien conectado.",
          "Prueba con otro cable si es posible.",
          "Asegúrate de que el monitor no tenga configuraciones alteradas.",
      
          "✅ Método 6: Reiniciar el equipo",
          "Presiona Ctrl + Alt + Supr.",
          "Selecciona el icono de encendido.",
          "Haz clic en 'Reiniciar'."
        ],
      
        resultadoEsperado: "Los colores de la pantalla deberían verse normales, sin tonos extraños o apagados durante el juego.",
      
        problemasComunes: [
          { 
            problema: "Los colores siguen lavados", 
            solucion: "Desactivar HDR o ajustar configuración de color del monitor." 
          },
          { 
            problema: "Solo ocurre en un juego", 
            solucion: "Revisar configuración gráfica específica del juego." 
          },
          { 
            problema: "Colores incorrectos en todo el sistema", 
            solucion: "Restablecer configuración de la tarjeta gráfica o actualizar drivers." 
          }
        ],
      
        conclusion: "Los problemas de color suelen deberse a configuraciones incorrectas, HDR o controladores. Con estos pasos, puedes recuperar la calidad visual adecuada."
      },  
      { 
        id: 17,
        slug: "el-mando-de-consola-no-responde-en-pc",
        title: "El mando de consola no responde en PC",
        intro: "Este tutorial explica cómo solucionar problemas cuando un mando de consola no responde o no es detectado en una PC con Windows.",
        imageSrc: "/landing/mando.png",
        imageAlt: "Portada del tutorial: El mando de consola no responde en PC",
        keywords: ["mando", "control", "consola", "pc", "juegos", "soporte"],
        categoria: "Software / Hardware",
        dificultad: "Básico - Intermedio",
        requisitosPrevios: ["Computadora con Windows"],
        materiales: ["Cable USB o Bluetooth", "Administrador de dispositivos", "Configuración de Windows"],
        
        pasos: [
          "✅ Método 1: Verificar conexión del mando",
          "Conecta el mando por USB o Bluetooth.",
          "Asegúrate de que esté encendido.",
          "Prueba otro puerto USB si es necesario.",
      
          "✅ Método 2: Reiniciar el equipo",
          "Presiona Ctrl + Alt + Supr.",
          "Selecciona el icono de encendido.",
          "Haz clic en 'Reiniciar'.",
      
          "✅ Método 3: Revisar en dispositivos Bluetooth",
          "Presiona Windows + I para abrir Configuración.",
          "Ve a Bluetooth y dispositivos.",
          "Verifica que el mando esté conectado.",
          "Si no aparece, vuelve a emparejarlo.",
      
          "✅ Método 4: Actualizar controladores",
          "Presiona Windows + X y abre el Administrador de dispositivos.",
          "Busca el mando en 'Dispositivos de interfaz humana'.",
          "Haz clic derecho y selecciona 'Actualizar controlador'.",
      
          "✅ Método 5: Probar en otro juego o aplicación",
          "Abre otro juego o programa.",
          "Verifica si el mando funciona.",
          "Si no, puede ser problema de compatibilidad.",
      
          "✅ Método 6: Configurar en plataforma de juego",
          "Si usas Steam, abre configuración.",
          "Ve a 'Controlador'.",
          "Activa soporte para el tipo de mando.",
          "Configura el control."
        ],
      
        resultadoEsperado: "El mando debería ser detectado y funcionar correctamente en la PC.",
      
        problemasComunes: [
          { 
            problema: "El mando no aparece", 
            solucion: "Verificar conexión o volver a emparejar el dispositivo." 
          },
          { 
            problema: "El mando se conecta pero no responde", 
            solucion: "Configurar el control en el juego o plataforma." 
          },
          { 
            problema: "No funciona en ningún juego", 
            solucion: "Actualizar drivers o probar otro cable/control." 
          }
        ],
      
        conclusion: "Los problemas con mandos en PC suelen deberse a conexión, compatibilidad o controladores. Siguiendo estos pasos, se puede lograr que funcionen correctamente."
      },
      { 
        id: 18,
        slug: "audio-desfasado-o-con-pequenos-crujidos",
        title: "Audio desfasado o con pequeños crujidos",
        intro: "Este tutorial explica cómo solucionar problemas de audio desfasado, con retraso o crujidos en Windows.",
        imageSrc: "/landing/roto.png",
        imageAlt: "Portada del tutorial: Audio desfasado o con pequeños crujidos",
        keywords: ["audio", "desfasado", "crujidos", "sonido", "latencia", "soporte"],
        categoria: "Software / Hardware",
        dificultad: "Básico - Intermedio",
        requisitosPrevios: ["Computadora con Windows"],
        materiales: ["Configuración de sonido", "Administrador de dispositivos", "Audífonos o bocinas"],
        
        pasos: [
          "✅ Método 1: Reiniciar el equipo",
          "Presiona Ctrl + Alt + Supr.",
          "Selecciona el icono de encendido.",
          "Haz clic en 'Reiniciar'.",
      
          "✅ Método 2: Verificar dispositivo de salida",
          "Haz clic en el icono de sonido.",
          "Selecciona el dispositivo correcto.",
          "Asegúrate de que no esté en silencio.",
      
          "✅ Método 3: Desactivar mejoras de audio",
          "Presiona Windows + R.",
          "Escribe 'mmsys.cpl' y presiona Enter.",
          "Selecciona tu dispositivo de audio.",
          "Ve a 'Propiedades'.",
          "Desactiva 'Mejoras de audio'.",
      
          "✅ Método 4: Cambiar formato de audio",
          "En propiedades de audio, ve a 'Opciones avanzadas'.",
          "Cambia la calidad de formato (por ejemplo 16 bit, 44100 Hz).",
          "Aplica los cambios.",
      
          "✅ Método 5: Actualizar controlador de audio",
          "Presiona Windows + X y abre el Administrador de dispositivos.",
          "Expande 'Controladoras de sonido'.",
          "Actualiza el controlador.",
      
          "✅ Método 6: Cerrar programas en segundo plano",
          "Abre el Administrador de tareas.",
          "Cierra aplicaciones que consuman recursos.",
          "Prueba el audio nuevamente."
        ],
      
        resultadoEsperado: "El audio debería reproducirse de forma sincronizada y sin crujidos.",
      
        problemasComunes: [
          { 
            problema: "El audio sigue desfasado", 
            solucion: "Cambiar formato de audio o revisar configuración del programa." 
          },
          { 
            problema: "Se escuchan crujidos constantes", 
            solucion: "Desactivar mejoras de audio o actualizar controladores." 
          },
          { 
            problema: "Solo ocurre en ciertas aplicaciones", 
            solucion: "Revisar configuración interna de audio en esa aplicación." 
          }
        ],
      
        conclusion: "Los problemas de audio suelen estar relacionados con configuración, controladores o latencia. Con estos métodos, es posible mejorar la calidad del sonido."
      },
      { 
        id: 19,
        slug: "un-puerto-usb-deja-de-funcionar",
        title: "Un puerto USB deja de funcionar",
        intro: "Este tutorial explica cómo solucionar problemas cuando un puerto USB deja de funcionar en una computadora con Windows.",
        imageSrc: "/landing/puertousb.png",
        imageAlt: "Portada del tutorial: Un puerto USB deja de funcionar",
        keywords: ["usb", "puerto", "no funciona", "hardware", "windows", "soporte"],
        categoria: "Software / Hardware",
        dificultad: "Básico - Intermedio",
        requisitosPrevios: ["Computadora con Windows"],
        materiales: ["Administrador de dispositivos", "Configuración de energía", "Dispositivo USB"],
        
        pasos: [
          "✅ Método 1: Probar con otro dispositivo USB",
          "Conecta otro dispositivo al mismo puerto.",
          "Verifica si funciona.",
          "Si no funciona, el problema puede ser el puerto.",
      
          "✅ Método 2: Probar otro puerto USB",
          "Conecta el dispositivo en otro puerto.",
          "Verifica si es detectado correctamente.",
      
          "✅ Método 3: Reiniciar el equipo",
          "Presiona Ctrl + Alt + Supr.",
          "Selecciona el icono de encendido.",
          "Haz clic en 'Reiniciar'.",
      
          "✅ Método 4: Actualizar controladores USB",
          "Presiona Windows + X y abre el Administrador de dispositivos.",
          "Expande 'Controladoras de bus serie universal'.",
          "Haz clic derecho en cada dispositivo USB.",
          "Selecciona 'Actualizar controlador'.",
      
          "✅ Método 5: Desinstalar y reinstalar controladores USB",
          "En el Administrador de dispositivos, haz clic derecho en los controladores USB.",
          "Selecciona 'Desinstalar dispositivo'.",
          "Reinicia el equipo para que se reinstalen automáticamente.",
      
          "✅ Método 6: Desactivar ahorro de energía en USB",
          "En el Administrador de dispositivos, abre propiedades del dispositivo USB.",
          "Ve a la pestaña 'Administración de energía'.",
          "Desactiva la opción de ahorro de energía."
        ],
      
        resultadoEsperado: "El puerto USB debería volver a funcionar correctamente y reconocer dispositivos.",
      
        problemasComunes: [
          { 
            problema: "El puerto sigue sin funcionar", 
            solucion: "Puede tratarse de un daño físico en el puerto." 
          },
          { 
            problema: "El dispositivo no es reconocido", 
            solucion: "Actualizar controladores o probar con otro cable/dispositivo." 
          },
          { 
            problema: "Funciona de forma intermitente", 
            solucion: "Revisar suciedad en el puerto o configuración de energía." 
          }
        ],
      
        conclusion: "Los problemas en puertos USB pueden deberse a fallos de controladores, configuración o daño físico. Con estos pasos, puedes identificar y solucionar el problema."
      },
      { 
        id: 20,
        slug: "conectaste-un-disco-duro-o-ssd-nuevo-y-no-aparece",
        title: "Conectaste un disco duro o SSD nuevo y no aparece",
        intro: "Este tutorial explica cómo solucionar cuando un disco duro o SSD nuevo no aparece en Windows.",
        imageSrc: "/landing/nvme.png",
        imageAlt: "Portada del tutorial: Conectaste un disco duro o SSD nuevo y no aparece",
        keywords: ["disco", "ssd", "no aparece", "almacenamiento", "hardware", "soporte"],
        categoria: "Software / Hardware",
        dificultad: "Básico - Intermedio",
        requisitosPrevios: ["Computadora con Windows"],
        materiales: ["Administrador de discos", "Administrador de dispositivos", "Cable de conexión"],
        
        pasos: [
          "✅ Método 1: Verificar conexión física",
          "Asegúrate de que el disco esté bien conectado.",
          "Revisa cables SATA o USB.",
          "Verifica que esté encendido (si aplica).",
      
          "✅ Método 2: Revisar en Administración de discos",
          "Presiona Windows + X.",
          "Selecciona 'Administración de discos'.",
          "Busca el disco nuevo en la lista.",
          "Si aparece como no asignado, inicialízalo y crea un volumen.",
      
          "✅ Método 3: Asignar letra de unidad",
          "En Administración de discos, haz clic derecho en el disco.",
          "Selecciona 'Cambiar letra y rutas de acceso'.",
          "Asigna una letra disponible.",
      
          "✅ Método 4: Actualizar controladores",
          "Presiona Windows + X y abre el Administrador de dispositivos.",
          "Expande 'Unidades de disco'.",
          "Actualiza el controlador del disco.",
      
          "✅ Método 5: Reiniciar el equipo",
          "Presiona Ctrl + Alt + Supr.",
          "Selecciona el icono de encendido.",
          "Haz clic en 'Reiniciar'.",
      
          "✅ Método 6: Verificar en BIOS/UEFI",
          "Reinicia el equipo.",
          "Entra al BIOS/UEFI.",
          "Verifica que el disco sea detectado."
        ],
      
        resultadoEsperado: "El disco duro o SSD debería aparecer en el sistema y estar listo para usarse.",
      
        problemasComunes: [
          { 
            problema: "El disco no aparece en Administración de discos", 
            solucion: "Verificar conexión física o probar en otro puerto/cable." 
          },
          { 
            problema: "Aparece pero no se puede usar", 
            solucion: "Inicializar y formatear el disco correctamente." 
          },
          { 
            problema: "No aparece en BIOS", 
            solucion: "Revisar conexión o posible fallo del disco." 
          }
        ],
      
        conclusion: "Cuando un disco nuevo no aparece, generalmente es por falta de inicialización, asignación de letra o conexión incorrecta. Con estos pasos, puedes dejarlo listo para usar."
      }];

export const tutoriales = tutorialesBase;

export function getTutorialBySlug(slug: string) {
  return tutoriales.find((tutorial) => tutorial.slug === slug);
}

