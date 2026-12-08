/* =====================================================================
   CIMA · Configuración
   1) Pega aquí la dirección (Project URL) y la clave pública
      (anon public key) de tu proyecto de Supabase.
      Mientras estén vacías, la plataforma funciona en modo demostración.
   2) Para publicar una versión nueva: cambia "version" y agrega una
      entrada al inicio de "novedades".
   ===================================================================== */
window.CIMA_CONFIG = {
  supabaseUrl: 'https://kxowpfkmimtwusbpsvov.supabase.co',
  supabaseKey: 'sb_publishable_-GOaNVGfDbtri33OVe4xLg_jf0jUsuU',

  version: '1.4',
  docenteNombre: 'Ing. Héctor Espinoza',
  carrera: 'Alimentos',
  institucion: 'ULEAM',
  aprobacion: 7,            // nota mínima para aprobar un tema (sobre 10)

  proximamente: [],

  novedades: [
    { v: '1.4', fecha: 'diciembre de 2026', items: [
      'Tu certificado se actualiza solo: muestra tus mejores notas hasta hoy y la fecha de actualización.',
      'Si una materia suma temas, tu certificado queda "por completar" y te indica qué temas faltan. La calificación final aparece cuando los apruebes todos.',
      'Ya puedes cambiar tu contraseña en Mi perfil.'
    ]},
    { v: '1.3.1', fecha: 'noviembre de 2026', items: [
      'Al entrar después de una actualización, CIMA te muestra este aviso con las novedades.',
      'Todas las novedades están en el enlace Novedades, al pie de cada página.'
    ]},
    { v: '1.3', fecha: 'noviembre de 2026', items: [
      'Sugerencias de repaso: si fallas un paso (hipótesis, supuestos, cálculo, decisión) o no apruebas un tema, CIMA te recomienda qué tema previo repasar.',
      'Cada tema muestra qué conviene dominar antes.',
      'Nueva sección Nivelación: la sumatoria, despejar una variable, porcentajes y redondeo, y del enunciado a la ecuación.',
      'Estadística 3.5: ¿Qué prueba uso?, con el análisis previo de normalidad y varianzas, la matriz de pruebas paramétricas y no paramétricas y rutas en JASP y Excel.',
      'Diseño Experimental: paso de pronóstico con la ecuación del modelo en los factoriales 2², 2³ y a × b.'
    ]},
    { v: '1.2', fecha: 'noviembre de 2026', items: [
      'Diseño Experimental se organiza en las 4 unidades del sílabo y pasa de 7 a 12 temas.',
      'Temas nuevos: DCA desbalanceado con Tukey-Kramer, cuadro latino, cuadro grecolatino, bloques incompletos balanceados (tratamientos y bloques ajustados, con sus gráficas de medias) y factorial general a × b.',
      'Cada tema nuevo trae su laboratorio de 6 pestañas con salida estilo SPSS, datos descargables y sintaxis.',
      'El árbol “¿Qué diseño uso?” incluye los diseños nuevos.',
      'Calidad · Ishikawa: si una causa queda en la M equivocada, la plataforma dice a qué M pertenece y por qué.',
      'El certificado de Diseño Experimental ahora pide los 12 temas. Los certificados emitidos antes se mantienen.'
    ]},
    { v: '1.1.2', fecha: 'noviembre de 2026', items: [
      'Buzón de sugerencias con capturas de pantalla, desde cada tema; el docente responde y el estudiante recibe el aviso.',
      'Certificado con el detalle de cada tema: nota del primer intento, mejor nota e intentos, más la versión de CIMA.',
      'Dashboard: pestañas Certificados y Buzón, y botón para restablecer contraseñas.',
      'Respuestas numéricas: se acepta una diferencia de hasta 0,01 (segundo decimal) por redondeo; los enteros deben ser exactos. Se corrige el uso del signo %.',
      'CIMA se puede instalar como app en el celular o la computadora.'
    ]},
    { v: '1.1.1', fecha: 'noviembre de 2026', items: [
      'Modo práctica para el docente: botón Practicar para ver y usar CIMA como estudiante sin salir de la cuenta.'
    ]},
    { v: '1.1', fecha: 'noviembre de 2026', items: [
      'Nueva materia: Diseño Experimental (7 temas) con DCA, DBCA y factoriales 2² y 2³, salida estilo SPSS y datos descargables.',
      'Nueva materia: Gestión de la Calidad (8 temas) con Ishikawa, Pareto y dispersión interactivos, gráficos de control, capacidad, muestreo y HACCP.',
      'Estadística: unidades 3 y 4 (8 temas): intervalos, hipótesis, pruebas t, correlación, regresión, chi-cuadrado y ANOVA, con Excel y JASP.',
      'Fundamentos de Métodos Numéricos: unidades 3 y 4 (7 temas): funciones, sistemas y matrices.',
      'Laboratorios por pestañas: cuándo usar cada análisis, organizar datos, paso a paso, leer la salida e interpretar.',
      'Modo proyector y hojas de ejercicios imprimibles con solucionario para el docente.'
    ]},
    { v: '1.0.1', fecha: 'noviembre de 2026', items: [
      'Logros: cada nivel muestra la altura y un dato curioso de su montaña.',
      'Aviso especial al subir de nivel.'
    ]},
    { v: '1.0', fecha: 'noviembre de 2026', items: [
      'Lanzamiento de CIMA: todas las materias en una sola plataforma.',
      'Estadística: 9 temas de estadística descriptiva y probabilidad.',
      'Fundamentos de Métodos Numéricos: unidades 1 y 2 (8 temas).',
      'Niveles, insignias, rachas y certificados por materia.'
    ]}
  ]
};
