---
title: "Glosario de Algoritmos y Programación"
shortTitle: "Glosario"
description: "Diccionario técnico A–Z adaptado al temario de 1.º Año: fundamentos, PSeInt, modularidad, control de flujo, C++, arreglos, matrices, búsqueda, ordenamiento, registros struct y sistemas ABM."
modules: ["Módulo 1", "Módulo 2", "Módulo 3", "Módulo 4"]
tags: ["Glosario", "Conceptos", "PSeInt", "C++", "Arreglos", "Registros"]
badge: "Glosario A–Z"
icon: "A–Z"
accent: "gold"
order: 2
tocDepth: 2
layout: "glossary"
updatedAt: "2027"
sourceNote: "Adaptado de Glosario-Programacion y ampliado con el temario oficial 2027 de Algoritmos y Programación (UCSE DASS)."
---

## A

### ABM (Alta, Baja, Modificación)
Conjunto clásico de operaciones de gestión sobre una colección de registros en memoria o archivo: Alta (agregar con clave única), Baja (lógica o física) y Modificación (actualizar campos existentes).

### Acumulador
Variable que va sumando o combinando valores parciales a lo largo de un ciclo (por ejemplo, `suma += nota`), inicializada habitualmente en el elemento neutro (`0` para sumas, `1` para productos).

### Algoritmo
Conjunto de pasos bien definidos que permiten solucionar un problema o realizar una tarea específica. Los algoritmos pueden implementarse en cualquier lenguaje de programación.

### Análisis de Complejidad
Evaluación de la eficiencia de un algoritmo en términos de tiempo de ejecución y espacio en memoria en función del tamaño de la entrada. Se suele expresar en notación Big O.

### Argumento
Valor que se pasa a una función cuando es llamada. Este valor es procesado por la función para realizar una tarea específica.

### Arquitectura Von Neumann
Modelo de computadora clásica compuesto por CPU (unidad de control y ALU), memoria principal compartida para datos e instrucciones, y dispositivos de entrada/salida.

### Array (Arreglo)
Estructura de datos que almacena múltiples valores en una secuencia indexada. Los arrays permiten el acceso rápido a cualquier elemento usando su índice (que habitualmente se corresponde con el 0).

### Array decay
Comportamiento de C/C++ por el cual un arreglo estático pierde su información de tamaño al pasarse a una función y se degrada a un puntero a su primer elemento, por lo que conviene pasar el tamaño lógico aparte.

### Arreglo de registros (AoS)
Estructura *Array of Structs* donde cada posición de un vector almacena un registro (`struct`) completo con todos sus campos, permitiendo modelar listas de entidades (alumnos, productos, turnos).

### Asignación destructiva
Operación en la que guardar un nuevo valor en una variable reemplaza y elimina definitivamente el valor que contenía antes.

## B

### Baja lógica y baja física
Formas de eliminar un registro en un sistema ABM. La baja lógica solo lo marca como inactivo (por ejemplo, `activo = false`); la baja física lo quita de la colección desplazando los elementos restantes (*Shift Left*).

### Bandera (Flag)
Variable booleana que actúa como señal para recordar si ocurrió un evento o condición durante la ejecución (por ejemplo, `encontrado = true`) y controlar el flujo posterior.

### Big O
Notación que describe la complejidad temporal o espacial de un algoritmo en el peor de los casos. Mide cómo el rendimiento de un algoritmo escala con el tamaño de la entrada.

### Binario
Sistema numérico en base 2, que solo utiliza los dígitos 0 y 1. Es el lenguaje fundamental de los equipos informáticos.

### Bit
Unidad mínima de información en computación que puede tener solo dos valores: 0 o 1.

### Booleano
Tipo de dato que solo puede tener dos valores posibles: verdadero (True) o falso (False). Utilizado comúnmente en expresiones condicionales.

### Bucles (Loops)
Estructura de control que permite repetir una secuencia de instrucciones hasta que se cumpla una condición específica. Los tipos más comunes son for, while y do while.

### Buffer
Espacio temporal en memoria que almacena datos mientras son transferidos entre diferentes partes de un programa o hardware. Los buffers se usan comúnmente para mejorar la eficiencia de entrada/salida.

### Bug
Error o fallo en el código que provoca que un programa no funcione correctamente. La depuración (debugging) es el proceso de encontrar y corregir estos errores.

### Búsqueda binaria
Algoritmo eficiente (*O(log n)*) que encuentra un elemento en un arreglo **previamente ordenado**, descartando la mitad del rango de búsqueda en cada comparación.

### Búsqueda lineal (secuencial)
Algoritmo que recorre una colección elemento por elemento desde el inicio hasta hallar el valor buscado o llegar al final (*O(n)*). No requiere que los datos estén ordenados.

## C

### camelCase y PascalCase
Convenciones de nomenclatura para identificadores sin espacios: `camelCase` inicia en minúscula (variables y funciones) y `PascalCase` inicia cada palabra en mayúscula (por ejemplo, SubProcesos en PSeInt).

### Capacidad (Tamaño físico)
Cantidad máxima fija de elementos que puede almacenar un arreglo estático en memoria, definida al declararlo (por ejemplo, `const int CAPACIDAD = 100;`).

### Casting (Conversión de tipos)
Conversión explícita o implícita de un dato de un tipo a otro (por ejemplo, `static_cast<double>(a) / b` en C++ para evitar la división entera).

### Centinela
Valor especial acordado (como `-1`, `0` o `"FIN"`) que indica el final de la carga de datos en un ciclo de cantidad desconocida de iteraciones.

### Clave única (Key)
Campo de un registro (como DNI, legajo o código) que identifica de forma irrepetible a cada elemento para evitar duplicados en altas y permitir búsquedas precisas.

### CLI (Command-line interface)
Interfaz basada en texto que permite a los usuarios interactuar con el sistema operativo o el software mediante la introducción de comandos.

### Código fuente (Source code)
Conjunto de instrucciones y declaraciones escritas en un lenguaje de programación, que luego son compiladas o interpretadas para ser ejecutadas por una máquina.

### Código limpio (Clean Code)
Código que es fácil de leer, comprender, y mantener. Se caracteriza por una estructura clara, nombres descriptivos, y la ausencia de redundancias o complejidad innecesaria.

### Cola (Queue)
Estructura de datos que opera según el principio FIFO (First In, First Out), donde el primer elemento añadido es el primero en ser procesado.

### Compilación (Build)
Proceso de transformar código fuente en un archivo ejecutable o artefacto listo para ejecutarse. En lenguajes compilados como C++, el compilador genera código máquina; en proyectos web modernos suele referirse al empaquetado para producción (build).

### Compilador
Programa que convierte el código fuente escrito en un lenguaje de alto nivel a un lenguaje de máquina ejecutable.

### Comportamiento indefinido (UB)
Situación en C/C++ en la que el estándar no garantiza qué ocurrirá al ejecutar una instrucción inválida (acceder fuera de rango, usar variables sin inicializar o desbordar un entero con signo).

### Condicional
Estructura de control que permite tomar decisiones en el flujo de un programa según una condición booleana (True o False). Los condicionales comunes incluyen if, else if, else, y switch case.

### Constante
Identificador cuyo valor no puede modificarse después de su inicialización (por ejemplo, `const` en C++ y JavaScript). Ayuda a evitar cambios accidentales y hace más legible el código.

### Contador
Variable entera que se incrementa o decrementa en un paso fijo (normalmente `+1`) cada vez que ocurre un suceso o se repite una iteración.

### Control de versiones (Version Control)
Sistema que permite gestionar los cambios en el código fuente a lo largo del tiempo, facilitando la colaboración entre desarrolladores y el mantenimiento de un historial de versiones, como Git o Subversion.

### CRUD (Create, Read, Update, Delete)
Acrónimo que describe las cuatro operaciones básicas sobre datos persistentes: Crear, Leer, Actualizar y Eliminar. En sistemas en memoria de AyP suele denominarse ABM (Alta, Baja y Modificación).

## D

### Depuración (Debugging)
Proceso de identificar, rastrear y corregir errores o fallos en un programa para asegurarse de que funcione correctamente.

### Desbordamiento de pila (Stack Overflow)
Error en tiempo de ejecución que ocurre cuando se agota la memoria de la pila de llamadas (Stack), habitualmente por recursión infinita o variables locales excesivamente grandes.

### Diagramas de flujo
Representación gráfica de un proceso o algoritmo que muestra las decisiones, entradas, salidas y flujo de control mediante símbolos y flechas.

### Diseño descendente (Top-Down)
Estrategia de resolución que divide un problema grande y complejo en subproblemas más pequeños e independientes hasta que cada uno sea simple de implementar.

## E

### Eficiencia
Medida que representa cómo un algoritmo o programa utiliza los recursos disponibles, como su tiempo de ejecución y espacio en memoria, para resolver un problema o ejecutar una tarea.

### Elemento
Unidad individual dentro de una estructura de datos como un array o una lista. Por ejemplo, en el array [1, 2, 3], los elementos son 1, 2 y 3.

### Enlazador (Linker)
Herramienta que combina los archivos objeto generados por el compilador y las bibliotecas estándar en un único programa ejecutable.

### Ensamblador (Assembler)
Un programa que traduce código en lenguaje ensamblador (un lenguaje de bajo nivel) a código máquina, que es directamente entendible por el procesador de un ordenador.

### Entrada (Input)
Datos o información proporcionados a un programa para ser procesados. La entrada puede venir del usuario, de un archivo, de otro programa o de una base de datos.

### Estilo de código
Conjunto de convenciones y reglas sobre cómo debe estructurarse el código en un lenguaje de programación. Facilita la lectura y mantenimiento del código.

### Excepción (Exception)
Evento anómalo o error que ocurre durante la ejecución de un programa y que interrumpe su flujo normal. Las excepciones pueden ser gestionadas con estructuras como try/catch.

## F

### FIFO (First In, First Out)
Estructura de datos en la que el primer elemento añadido es el primero en ser retirado, como en una cola.

### Función (Function)
Bloque de código que realiza una tarea específica y que puede ser invocado múltiples veces dentro de un programa. Las funciones permiten modularizar y reutilizar el código.

## G

### Git
Sistema de control de versiones distribuido que permite a los desarrolladores llevar un historial de cambios en el código y trabajar en colaboración en proyectos de manera eficiente.

### GitHub
Plataforma en línea que permite a los desarrolladores alojar sus repositorios de Git, colaborar con otros programadores y compartir proyectos de código abierto. Entre otras funcionalidades extra.

### GUI (Graphical User Interface)
Interfaz gráfica que permite a los usuarios interactuar con un sistema mediante elementos visuales como ventanas, botones y menús, en lugar de usar solo comandos de texto.

## I

### IDE (Entorno de Desarrollo Integrado)
Software que proporciona un conjunto de herramientas para facilitar el desarrollo de software, como un editor de código, un depurador y un compilador, todo en un solo entorno.

### Identificador
Nombre elegido por el programador para referenciar variables, constantes, funciones, arreglos o registros, respetando las reglas sintácticas del lenguaje.

### Índice (Index)
Posición numérica asignada a un elemento dentro de una estructura de datos como un array o lista, que permite acceder a él de manera rápida y directa.

### Iteración
Proceso de repetir una secuencia de instrucciones o pasos en un bucle, hasta que se cumple una condición de finalización. Los bucles for y while son comunes para realizar iteraciones.

## K

### Keyword (Palabra clave)
Término reservado por la sintaxis de un lenguaje de programación con un significado especial que no puede usarse como nombre de variable o función (por ejemplo, `if`, `else`, `while`, `return`, `const`).

## L

### Lenguaje de Alto nivel
Lenguajes de programación que están más cerca del lenguaje humano y se abstraen de los detalles del hardware, como Python, Java, o JavaScript. Son más fáciles de entender y usar, aunque a veces menos eficientes que los lenguajes de bajo nivel.

### Lenguaje de Bajo Nivel
Lenguaje cercano al código máquina con menor abstracción del hardware, como Ensamblador o lenguajes de propósito de sistemas como C/C++.

### LIFO (Last In, First Out)
Estructura de datos en la que el último elemento añadido es el primero en salir, como en una pila.

### Local
Hace referencia a un entorno o recurso que se encuentra en la máquina del usuario (como un servidor, base de datos o archivo) y no en una ubicación remota.

## M

### Matriz (Arreglo bidimensional)
Arreglo organizado en filas y columnas al que se accede mediante dos índices (`matriz[fila][columna]`), útil para representar tablas, grillas o tableros.

### Módulo (Module)
Unidad reutilizable de software que encapsula funciones, datos o responsabilidades relacionadas (por ejemplo, un SubProceso/archivo en PSeInt/C++ o un archivo ES Module en JavaScript).

## N

### Namespace (Espacio de nombres)
Contexto que agrupa identificadores (variables, funciones, tipos) bajo un mismo nombre para evitar colisiones, como `std` en C++ (`using namespace std;`).

### Nested (Anidado)
Situación en la que un bloque de código, como un bucle o condicional, está contenido dentro de otro bloque. El código anidado puede aumentar la complejidad de un programa.

### Null
Valor especial que indica la ausencia de un valor o la inexistencia de un objeto. Es común en muchos lenguajes de programación para representar “sin datos”.

## O

### Open Source (Código abierto)
Software cuyo código fuente está disponible públicamente para que cualquiera lo use, modifique y distribuya (aunque pueden existir restricciones). Por ejemplo: Linux, Python y Git.

### Operador aritmético
Símbolos utilizados en la programación para realizar operaciones matemáticas básicas como suma (+), resta (-), multiplicación (*), división (/) y módulo (%).

### Operador de asignación
Símbolos usados para asignar valores a variables, siendo el más común el operador igual (=), que asigna el valor de la derecha a la variable de la izquierda.

### Operador lógico
Operador que combina o niega expresiones booleanas: AND (`Y` / `&&`), OR (`O` / `||`) y NOT (`NO` / `!`).

### Operador relacional
Operador de comparación entre dos valores cuyo resultado es booleano (`true` o `false`): igualdad, desigualdad, menor, mayor, menor o igual y mayor o igual.

### Ordenamiento (Burbuja, Selección, Inserción)
Algoritmos clásicos para ordenar un arreglo según un criterio ascendente o descendente: Burbuja intercambia adyacentes, Selección busca el extremo en cada pasada e Inserción ubica cada elemento en su posición correcta.

### Out of Bounds (Índice fuera de rango)
Error que ocurre al intentar leer o escribir una posición inexistente de un arreglo (por ejemplo, índice negativo o mayor o igual a su capacidad). En C++ provoca comportamiento indefinido.

### Overflow (Desbordamiento)
Situación en la que el resultado de una operación supera el rango máximo representable por el tipo de dato numérico asignado.

### Overloading (Sobrecarga)
Capacidad de definir varias funciones con el mismo nombre pero distinta firma de parámetros (cantidad o tipo), muy utilizada en C++.

## P

### Padding (Alineación en memoria)
Bytes de relleno que el compilador inserta automáticamente entre campos de un `struct` para alinearlos en memoria RAM y acelerar el acceso del procesador.

### Parámetro (Parameter)
Variable que se pasa a una función o método para que este pueda realizar operaciones basadas en los valores proporcionados.

### Parsing (Análisis sintáctico)
Proceso de descomponer una secuencia de texto o código en sus componentes estructurales, como palabras clave y operadores, para analizar su significado o ejecutarlo.

### Pasaje por referencia (&)
Mecanismo que pasa la dirección o alias de la variable original a un subprograma, de modo que modificar el parámetro altera directamente la variable del llamador. Con `const &` evita copiar sin permitir cambios.

### Pasaje por valor
Mecanismo que entrega al subprograma una copia independiente del argumento; las modificaciones realizadas sobre el parámetro no afectan la variable original.

### Pensamiento computacional
Conjunto de habilidades para resolver problemas de forma sistemática: descomposición, reconocimiento de patrones, abstracción y diseño de algoritmos.

### Pila (Stack)
Estructura de datos que sigue el principio LIFO (Last In, First Out), donde el último elemento en entrar es el primero en salir. Se utiliza comúnmente en algoritmos y para la gestión de la memoria.

### Procedimiento (SubProceso)
Subprograma que ejecuta una tarea o modifica datos (por ejemplo, imprimir un menú o cargar valores por referencia) sin devolver un único valor mediante `return` (`void` en C++).

### Programación imperativa
Paradigma de programación que se centra en describir los pasos necesarios para lograr un resultado, utilizando instrucciones secuenciales, bucles y cambios en el estado del programa.

### Prototipo de función
Declaración adelantada de la firma de una función (tipo de retorno, nombre y tipos de parámetros) antes de `main()` para que el compilador valide las llamadas aunque la definición esté más abajo.

### Prueba de escritorio (Trazabilidad)
Simulación manual paso a paso de la ejecución de un algoritmo usando una tabla con el valor de cada variable en cada línea para verificar su lógica y detectar errores.

### PSeInt
Entorno educativo para escribir, ejecutar y depurar algoritmos en pseudocódigo en español y generar diagramas de flujo. En la cátedra se utiliza con el perfil estricto.

### Pseudocódigo
Descripción informal de un algoritmo que utiliza una mezcla de lenguaje natural y sintaxis de programación. Se utiliza para planificar el código sin preocuparse por los detalles de la sintaxis.

### Puntero
Variable que almacena la dirección de memoria de otra variable u objeto. En C++ los arreglos estáticos decaen a un puntero al primer elemento cuando se pasan a funciones.

## R

### Recursión
Técnica de programación en la que una función se llama a sí misma, directa o indirectamente, para resolver problemas que pueden descomponerse en subproblemas más pequeños.

### Refactorización
Proceso de reescribir y mejorar la estructura interna del código sin cambiar su comportamiento externo. Se realiza para mejorar la legibilidad, la eficiencia o la mantenibilidad.

### Registro (struct)
Tipo de dato compuesto que agrupa bajo un mismo nombre varios campos que pueden ser de distintos tipos (por ejemplo, `int legajo; string nombre; double promedio;`).

### Retorno (Return)
Declaración en una función que termina su ejecución y devuelve un valor al código que llamó a esa función.

### Runtime (Tiempo de Ejecución)
Fase durante la cual un programa ejecuta sus instrucciones. También puede referirse al entorno que soporta dicha ejecución.

## S

### Salida (Output)
Información o resultado que produce un programa luego de procesar las entradas, ya sea por consola (`Escribir` / `cout`), interfaz gráfica o respuesta de red.

### Scope (Ámbito)
Región del programa donde una variable, parámetro o función es visible y puede utilizarse. Suele distinguirse entre ámbito global, de función y de bloque.

### Script
Programa corto o secuencia de comandos que automatiza tareas específicas o agrega interactividad, habitualmente en entornos como Bash, Node.js o el navegador.

### Shell
Interfaz que permite a los usuarios interactuar con el sistema operativo mediante comandos escritos en la línea de comandos.

### Síncrono
Modelo de ejecución en el que las tareas se ejecutan de manera secuencial, esperando a que una tarea termine antes de comenzar la siguiente. Común en operaciones de entrada/salida.

### Stack Trace
Lista de las funciones o métodos que están siendo ejecutados cuando ocurre un error en un programa. Los stack traces son útiles para depurar y encontrar la causa de un error.

### Switch
Estructura de control de flujo que permite ejecutar diferentes bloques de código en función del valor de una expresión. Es una alternativa más eficiente que múltiples if-else cuando se evalúa un mismo elemento varias veces.

## T

### Tamaño lógico
Cantidad real de elementos válidos cargados actualmente en un arreglo estático (`0 <= tam <= CAPACIDAD`), a diferencia de la capacidad física máxima.

### Test Unitario (Unit Test)
Prueba automatizada que verifica de forma aislada el comportamiento de una unidad pequeña de código (como una función o módulo) comprobando que produzca la salida esperada.

### Testing (Pruebas)
Proceso de evaluar software para identificar defectos y asegurar que funciona como se espera. Incluye pruebas unitarias, de integración y funcionales.

### Tipado dinámico (Dynamic Typing)
Característica de lenguajes como JavaScript en los que el tipo está asociado al valor y una variable puede almacenar distintos tipos durante la ejecución.

### Tipado estático (Static Typing)
Sistema de tipos donde las variables tienen un tipo definido y verificado en tiempo de compilación, como ocurre en C++ o en el perfil estricto de PSeInt.

### Token
Unidad básica de un lenguaje de programación, como una palabra clave, un operador o un identificador. En el contexto de seguridad, también puede referirse a un token de autenticación. Puede referirse al uso de tokens para representar información sensible de manera segura.

## U

### UTF-8
Formato de codificación de caracteres que puede representar cualquier carácter en Unicode. Es ampliamente utilizado en la web para manejar texto en múltiples idiomas.

## V

### Validación de entrada
Verificación de que los datos ingresados por el usuario o recibidos desde el exterior cumplan el tipo, rango o formato esperado antes de procesarlos.

### Variable
Espacio de memoria con nombre que almacena un valor modificable durante la ejecución de un programa. Según el lenguaje, puede requerir un tipo fijo desde su declaración (C++) o cambiar dinámicamente (JavaScript).

### Variable Global
Variable accesible desde cualquier parte del programa. Su uso excesivo puede dificultar el mantenimiento del código y generar errores inesperados.

### Vectores paralelos
Conjunto de arreglos distintos de igual tamaño donde el mismo índice `i` relaciona datos pertenecientes a una misma entidad (por ejemplo, `nombres[i]` y `notas[i]`). Se reemplazan por arreglos de `struct`.

## W

### Workflow (Flujo de trabajo)
Conjunto de pasos o procesos definidos para llevar a cabo una tarea o serie de tareas de manera estructurada y automatizada en un entorno de desarrollo o producción.
