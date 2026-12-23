export const LINKS = {
  campusVirtual: 'https://elearning.ucse.edu.ar/',
  githubOrg: 'https://github.com/UCSE-AyP',
  ucseSite: 'http://ucse.edu.ar/',
  configPseintDownload: '/downloads/configPseint.cfg',
  pseintSite: 'https://pseint.sourceforge.net/',
  lightbot: 'https://lightbot.com/flash.html',
  blocklyGames: 'https://blockly.games/?lang=es',
  oneCompilerCpp: 'https://onecompiler.com/cpp',
  zinjaiSite: 'https://sourceforge.net/projects/zinjai/',
  obsProject: 'https://obsproject.com/es',
  guiaTeorica: 'https://sites.google.com/fi.unju.edu.ar/ayp-guia-de-estudio-teorica',
  simulacros: {
    m1: 'https://ucse-ayp.github.io/1er-simulacro/',
    m2: 'https://ucse-ayp.github.io/2do-simulacro/',
    m3: 'https://ucse-ayp.github.io/3er-Simulacro/',
    m4: 'https://ucse-ayp.github.io/4to-simulacro/',
    recuIntegral: 'https://ucse-ayp.github.io/Recu-Integral/',
  },
};

export interface AyPModule {
  id: string;
  num: number;
  title: string;
  subtitle: string;
  period: string;
  examDate: string;
  simulacroDate: string;
  simulacroUrl: string;
  recupInfo: string;
  accentVar: string;
  badgeClass: string;
  units: { code: string; name: string; topics: string[] }[];
  techStack: string[];
}

export const MODULES: AyPModule[] = [
  {
    id: 'mod-1',
    num: 1,
    title: 'Fundamentos, Secuencialidad y Modularidad',
    subtitle: 'Pensamiento computacional, diagramación ANSI y diseño Top-Down en PSeInt',
    period: '23/03 al 29/04',
    examDate: 'Jueves 27/05/2027',
    simulacroDate: '20/05/2027',
    simulacroUrl: LINKS.simulacros.m1,
    recupInfo: 'Recup: 10/06 · Eliminatorio: 03/08',
    accentVar: 'var(--mod-1)',
    badgeClass: 'badge-mod-1',
    units: [
      {
        code: 'Unidad I',
        name: 'Fundamentos de la Programación y Resolución de Problemas',
        topics: [
          'Ciclo de vida del software, arquitectura Von Neumann y pensamiento computacional.',
          'Clasificación de problemas y modelo Entrada–Proceso–Salida.',
          'Diagramas de Flujo (ANSI), Bandas de Responsabilidad y perfil estricto en PSeInt.',
        ],
      },
      {
        code: 'Unidad II',
        name: 'Elementos de un Programa y Estructura Secuencial',
        topics: [
          'Tipos elementales (entero, real, carácter, lógico), variables, constantes y camelCase.',
          'Asignación destructiva, instrucciones Leer / Escribir y linealización matemática.',
          'Operadores aritméticos, relacionales, lógicos (Y, O, NO) y funciones RC, TRUNC, REDON, MOD.',
        ],
      },
      {
        code: 'Unidad III',
        name: 'Modularidad y Subprogramas (Enfoque Algorítmico)',
        topics: [
          'Diseño descendente (Top-Down) y descomposición en SubProcesos (PascalCase) y Funciones.',
          'Módulos de Salida, Proceso (retorno único) y Entrada (pasaje por referencia).',
          'Ámbito local/global y prueba de escritorio manual para depuración de errores.',
        ],
      },
    ],
    techStack: ['LightBot', 'Blockly Games', 'Diagramas ANSI', 'PSeInt Estricto', 'Prueba de Escritorio'],
  },
  {
    id: 'mod-2',
    num: 2,
    title: 'Estructuras de Control Condicionales y Repetitivas',
    subtitle: 'Toma de decisiones, ciclos, banderas y menús modulares en PSeInt',
    period: '04/05 al 01/07',
    examDate: 'Jueves 01/07/2027',
    simulacroDate: '29/06/2027',
    simulacroUrl: LINKS.simulacros.m2,
    recupInfo: 'Recup Eliminatorio (M1/M2): 03/08',
    accentVar: 'var(--mod-2)',
    badgeClass: 'badge-mod-2',
    units: [
      {
        code: 'Unidad IV',
        name: 'Lógica de Estructuras de Control Condicionales',
        topics: [
          'Alternativa simple (Si-Entonces) y doble (Si-Entonces-Sino) con exclusión mutua.',
          'Validaciones booleanas encapsuladas en funciones puras y decisiones jerárquicas anidadas.',
          'Alternativa múltiple (Según-Hacer y cláusula defensiva De Otro Modo).',
        ],
      },
      {
        code: 'Unidad V',
        name: 'Lógica de Estructuras de Control Repetitivas',
        topics: [
          'Ciclos Mientras, Para y Repetir-Mientras Que: criterios de selección y bucles anidados.',
          'Contadores, acumuladores, promedios seguros, banderas (flags), centinelas y extremos.',
          'Construcción de menús interactivos modulares ("Tríada del Menú": Repetir + Según + SubProcesos).',
        ],
      },
    ],
    techStack: ['Si / Según', 'Mientras / Para / Repetir', 'Banderas & Centinelas', 'Tríada del Menú', 'PSeInt'],
  },
  {
    id: 'mod-3',
    num: 3,
    title: 'Lenguaje C++, Arreglos y Matrices',
    subtitle: 'Transición al lenguaje compilado, memoria contigua, búsqueda y ordenamiento',
    period: '05/08 al 28/09',
    examDate: 'Jueves 16/09/2027',
    simulacroDate: '14/09/2027',
    simulacroUrl: LINKS.simulacros.m3,
    recupInfo: 'Recup: 12/10 · Integral: 11/11',
    accentVar: 'var(--mod-3)',
    badgeClass: 'badge-mod-3',
    units: [
      {
        code: 'Unidad VI',
        name: 'Implementación en Lenguaje C++',
        topics: [
          'Ciclo de compilación/enlazado en OneCompiler y ZinjaI (u otro IDE C++); cin, cout, getline y cin.ignore().',
          'Tipos estándar (int, double, char, bool, std::string), casting y operadores compuestos.',
          'Funciones, prototipos, void, pasaje por referencia (&), parámetros por defecto y sobrecarga.',
        ],
      },
      {
        code: 'Unidad VII',
        name: 'Estructuras de Datos Simples (Arreglos y Matrices)',
        topics: [
          'Vectores en Stack: CAPACIDAD física vs tamaño lógico (tam), array decay y protección const.',
          'CRUD en vectores: carga, filtros, búsqueda lineal, inserción (Shift Right) y baja (Shift Left).',
          'Búsqueda binaria, ordenamiento (Burbuja, Selección, Inserción), vectores paralelos y Matrices.',
        ],
      },
    ],
    techStack: ['C++', 'OneCompiler', 'ZinjaI', 'Vectores & Matrices', 'Búsqueda & Ordenamiento'],
  },
  {
    id: 'mod-4',
    num: 4,
    title: 'Estructuras Compuestas (Registros) y Sistemas ABM',
    subtitle: 'Modelado con struct, Arreglos de Registros (AoS) e integridad de datos en C++',
    period: '30/09 al 11/11',
    examDate: 'Jueves 04/11/2027',
    simulacroDate: '28/10/2027',
    simulacroUrl: LINKS.simulacros.m4,
    recupInfo: 'Recup Integral M3/M4 y Coloquio: 11/11',
    accentVar: 'var(--mod-4)',
    badgeClass: 'badge-mod-4',
    units: [
      {
        code: 'Unidad VIII',
        name: 'Estructuras de Datos Compuestas (Registros)',
        topics: [
          'Definición de struct, operador punto (.), estructuras anidadas y alineación en RAM (padding).',
          'Contratos modulares con registros: pasaje por valor, referencia (&) y const &.',
          'Arreglos de Registros (AoS): estadísticas, ordenamiento atómico y búsqueda binaria por clave.',
          'Sistema ABM completo en memoria: alta con unicidad de clave, modificación y baja lógica/física.',
        ],
      },
    ],
    techStack: ['struct C++', 'Array of Structs (AoS)', 'const &', 'ABM en Memoria', 'ZinjaI + OBS'],
  },
];

export const SIMULACROS = [
  {
    modNum: 1,
    badgeClass: 'badge-mod-1',
    title: '1.º Simulacro Oficial (Módulo 1 · PSeInt)',
    simulacroDate: '20/05/2027',
    examDate: '27/05/2027',
    url: LINKS.simulacros.m1,
    summary: 'Estructura secuencial, operadores, subprocesos, funciones y prueba de escritorio.',
  },
  {
    modNum: 2,
    badgeClass: 'badge-mod-2',
    title: '2.º Simulacro Oficial (Módulo 2 · PSeInt)',
    simulacroDate: '29/06/2027',
    examDate: '01/07/2027',
    url: LINKS.simulacros.m2,
    summary: 'Condicionales anidados, ciclos Mientras/Para/Repetir, banderas y menú modular.',
  },
  {
    modNum: 3,
    badgeClass: 'badge-mod-3',
    title: '3.º Simulacro Oficial (Módulo 3 · C++)',
    simulacroDate: '14/09/2027',
    examDate: '16/09/2027',
    url: LINKS.simulacros.m3,
    summary: 'Funciones C++, arreglos unidimensionales, corrimientos, búsqueda y ordenamiento.',
  },
  {
    modNum: 4,
    badgeClass: 'badge-mod-4',
    title: '4.º Simulacro Oficial (Módulo 4 · C++)',
    simulacroDate: '28/10/2027',
    examDate: '04/11/2027',
    url: LINKS.simulacros.m4,
    summary: 'Arreglos de Registros (struct), sistema ABM integral y traza de ordenamiento.',
  },
];

export interface MandatoryBookAyP {
  title: string;
  author: string;
  year: string;
  publisher: string;
  copies: string;
  scope: string;
}

export const MANDATORY_BIBLIOGRAPHY_AYP: MandatoryBookAyP[] = [
  {
    title: 'Cómo programar en C++',
    author: 'Deitel, Paul; Deitel, Harvey',
    year: '2021',
    publisher: 'Pearson Educación',
    copies: '1 ejemplar en Biblioteca UCSE',
    scope: 'Módulos 3 y 4 (Fundamentos C++, funciones, arreglos, registros y buenas prácticas)',
  },
  {
    title: 'Manejo de técnicas de programación',
    author: 'Fuenlabrada Velázquez, Sergio',
    year: '2015',
    publisher: 'Pearson Educación',
    copies: '1 ejemplar en Biblioteca UCSE',
    scope: 'Módulos 1 y 2 (Diagramación, pensamiento lógico y estructuras de control)',
  },
  {
    title: 'Algoritmos a fondo: con implementaciones en C y Java',
    author: 'Sznajdleder, Pablo',
    year: '2012',
    publisher: 'Alfaomega',
    copies: '1 ejemplar en Biblioteca UCSE',
    scope: 'Módulos 2, 3 y 4 (Algoritmos clásicos, búsqueda, ordenamiento y estructuras)',
  },
];

export interface AyPBibItem {
  category: 'obligatoria' | 'consulta' | 'doc-oficial' | 'entorno';
  type: string;
  title: string;
  author: string;
  desc: string;
  url: string;
  ctaLabel: string;
}

export const BIBLIOGRAPHY_TABS: { id: string; label: string; summary: string; items: AyPBibItem[] }[] = [
  {
    id: 'bib-pseint',
    label: 'Módulos 1–2 · Algoritmia & PSeInt',
    summary: 'Bibliografía base del 1.º Cuatrimestre: resolución de problemas, pseudocódigo, modularidad y prueba de escritorio.',
    items: [
      {
        category: 'obligatoria',
        type: 'Bibliografía Obligatoria UCSE',
        title: 'Manejo de técnicas de programación',
        author: 'Sergio Fuenlabrada Velázquez (2015) — Pearson',
        desc: 'Obra de referencia para comprender variables, operadores, diseño descendente y lógica algorítmica paso a paso.',
        url: 'https://pseint.sourceforge.net/',
        ctaLabel: 'Ver entorno PSeInt',
      },
      {
        category: 'consulta',
        type: 'Bibliografía de Consulta UCSE (3 ejemplares)',
        title: 'Fundamentos de Programación: Algoritmos, Estructuras de Datos y Objetos',
        author: 'Luis Joyanes Aguilar (2008) — McGraw-Hill',
        desc: 'Clásico de referencia en español para diagramas de flujo ANSI, subprogramas, parámetros por valor/referencia y ciclos.',
        url: 'https://sites.google.com/fi.unju.edu.ar/ayp-resolucion-de-problemas/',
        ctaLabel: 'Ver clase inicial',
      },
      {
        category: 'consulta',
        type: 'Bibliografía de Consulta UCSE (5 ejemplares)',
        title: 'Fundamentos de Algoritmos y Programación',
        author: 'Lage, Cataldi & Salgueiro (2008) — Nueva Librería',
        desc: 'Ejercitación comentada de estructuras secuenciales, condicionales, repetitivas y trazas manuales.',
        url: 'https://sites.google.com/fi.unju.edu.ar/ayp-trazabilidad-y-debugging',
        ctaLabel: 'Ver guía de trazabilidad',
      },
      {
        category: 'entorno',
        type: 'Perfil Oficial de Cátedra',
        title: 'PSeInt + Perfil Estricto UCSE (configPseint.cfg)',
        author: 'Cátedra Algoritmos y Programación',
        desc: 'Intérprete de pseudocódigo obligatorio en 1.º Cuatrimestre. Descargá el perfil estricto para exigir declaración de tipos y punto y coma.',
        url: LINKS.configPseintDownload,
        ctaLabel: 'Descargar configPseint.cfg',
      },
      {
        category: 'entorno',
        type: 'Pensamiento Computacional (Clase 02)',
        title: 'LightBot & Blockly Games (Español)',
        author: 'Entornos Visuales sin Sintaxis',
        desc: 'Juegos de lógica utilizados en el TP 01 para entrenar secuencias, procedimientos y bucles antes de pasar al código.',
        url: LINKS.blocklyGames,
        ctaLabel: 'Abrir Blockly Games',
      },
    ],
  },
  {
    id: 'bib-cpp',
    label: 'Módulos 3–4 · Lenguaje C++ & Estructuras',
    summary: 'Bibliografía obligatoria y documentación digital del 2.º Cuatrimestre: C++, vectores, matrices, ordenamiento y registros struct.',
    items: [
      {
        category: 'obligatoria',
        type: 'Bibliografía Obligatoria UCSE',
        title: 'Cómo programar en C++',
        author: 'Paul Deitel & Harvey Deitel (2021) — Pearson',
        desc: 'Manual integral de C++: entrada/salida, funciones por referencia (&), arreglos estáticos, ordenamiento y estructuras (struct).',
        url: 'https://en.cppreference.com/w/',
        ctaLabel: 'Complementar en cppreference',
      },
      {
        category: 'obligatoria',
        type: 'Bibliografía Obligatoria UCSE',
        title: 'Algoritmos a fondo: con implementaciones en C y Java',
        author: 'Pablo Sznajdleder (2012) — Alfaomega',
        desc: 'Desarrollo detallado de búsqueda secuencial/binaria, métodos de ordenamiento elemental, arreglos paralelos y registros.',
        url: 'https://ucse-ayp.github.io/3er-Simulacro/',
        ctaLabel: 'Practicar en 3.º Simulacro',
      },
      {
        category: 'doc-oficial',
        type: 'Referencia Oficial del Estándar',
        title: 'cppreference.com — Documentación Oficial de C++',
        author: 'C++ Reference Contributors (Act.)',
        desc: 'Referencia técnica de la biblioteca estándar (<iostream>, <string>, <iomanip>, tipos y sintaxis) incluida en la Planificación 2027.',
        url: 'https://en.cppreference.com/w/',
        ctaLabel: 'Abrir cppreference.com',
      },
      {
        category: 'doc-oficial',
        type: 'Guía Moderna Recomendada',
        title: 'LearnCpp.com — Tutorial Completo de C++ Moderno',
        author: 'Alex (LearnCpp)',
        desc: 'Explicaciones claras paso a paso sobre ámbito, compilación, paso por referencia constante (const &) y structs en memoria.',
        url: 'https://www.learncpp.com/',
        ctaLabel: 'Abrir LearnCpp.com',
      },
      {
        category: 'consulta',
        type: 'Obra Local UCSE (19 ejemplares)',
        title: 'Programación recreativa: ejercicios resueltos en C++ y cuentos',
        author: 'Ing. Luis Tomás Wayar (2015) — Editorial UCSE',
        desc: 'Libro editado por nuestra propia universidad con amplia disponibilidad en Biblioteca para entrenar lógica y C++.',
        url: 'https://ucse-ayp.github.io/4to-simulacro/',
        ctaLabel: 'Practicar en 4.º Simulacro',
      },
      {
        category: 'consulta',
        type: 'Bibliografía de Consulta UCSE',
        title: 'Diseño de algoritmos y su programación en C',
        author: 'Alejandra Méndez Girón (2013) — Alfaomega',
        desc: 'Diseño modular de algoritmos y transición desde la lógica estructurada hacia la codificación tipada.',
        url: 'https://ucse-ayp.github.io/Recu-Integral/',
        ctaLabel: 'Ver Portal Recu Integral',
      },
    ],
  },
  {
    id: 'bib-tools',
    label: 'Entornos, Simulacros & Protocolo',
    summary: 'Herramientas oficiales de cursada, compiladores, licencias educativas y portales de entrenamiento de la cátedra.',
    items: [
      {
        category: 'entorno',
        type: 'Compilador Web (Clases y TPs)',
        title: 'OneCompiler C++',
        author: 'Plataforma Online',
        desc: 'Compilador en el navegador usado en laboratorio y teoría para probar ejercicios en C++ al instante sin instalar nada.',
        url: LINKS.oneCompilerCpp,
        ctaLabel: 'Abrir OneCompiler C++',
      },
      {
        category: 'entorno',
        type: 'IDE Recomendado de C++',
        title: 'ZinjaI (IDE liviano y estricto para C++)',
        author: 'Proyecto ZinjaI (SourceForge)',
        desc: 'Podés usar el IDE que prefieras (ZinjaI, Dev-C++, etc.), pero recomendamos ZinjaI porque se usa en Estructura de Datos y es más estricto que Dev-C++ (por ejemplo, marca como error una función no void sin return).',
        url: LINKS.zinjaiSite,
        ctaLabel: 'Descargar ZinjaI',
      },
      {
        category: 'entorno',
        type: 'Campus Oficial de Entregas',
        title: 'Campus Virtual UCSE (elearning.ucse.edu.ar)',
        author: 'UCSE DASS',
        desc: 'Plataforma oficial donde se entregan los 14 Trabajos Prácticos, cuestionarios y comunicaciones de la cátedra.',
        url: LINKS.campusVirtual,
        ctaLabel: 'Ir al Campus Virtual',
      },
      {
        category: 'entorno',
        type: 'Auditoría de Exámenes',
        title: 'OBS Studio (Grabación de Pantalla Completa)',
        author: 'OBS Project (Software Libre)',
        desc: 'Obligatorio en todos los parciales y finales prácticos: grabación continua de pantalla completa sin cámara ni micrófono.',
        url: LINKS.obsProject,
        ctaLabel: 'Descargar OBS Studio',
      },
      {
        category: 'doc-oficial',
        type: 'Guía Oficial (Coloquio y Finales)',
        title: 'Guía de Estudio Teórica (AyP)',
        author: 'Cátedra Algoritmos y Programación',
        desc: 'Guía diseñada para preparar el Coloquio Teórico de Promoción y la instancia oral integral de Exámenes Finales Regulares y Libres.',
        url: LINKS.guiaTeorica,
        ctaLabel: 'Abrir Guía Teórica',
      },
      {
        category: 'doc-oficial',
        type: 'Portal de Simulacros',
        title: 'Simulacros y Exámenes Públicos (GitHub UCSE-AyP)',
        author: 'Cátedra Algoritmos y Programación',
        desc: 'Acceso unificado a los simulacros interactivos de los 4 módulos y al Portal de Recuperatorio Integral.',
        url: LINKS.simulacros.recuIntegral,
        ctaLabel: 'Abrir Portal UCSE-AyP',
      },
    ],
  },
];
