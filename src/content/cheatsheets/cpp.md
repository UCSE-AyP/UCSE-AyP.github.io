---
title: "C++ Cheatsheet"
shortTitle: "C++"
description: "Referencia rápida de fundamentos de C++: compilación, tipos de datos, entrada/salida, operadores, condicionales, bucles, arreglos, matrices, funciones y palabras reservadas."
modules: ["Módulo 3", "Módulo 4"]
tags: ["C++", "Tipos de datos", "Operadores", "Bucles", "Arrays", "Matrices", "Funciones"]
badge: "Fundamentos C++"
icon: "C++"
accent: "mod-3"
order: 1
updatedAt: "2027"
sourceNote: "Adaptado de la base de QuickRef.ME (C++) para Algoritmos y Programación (UCSE 2027), traducido al español y con correcciones de sintaxis C++ estándar."
---

## Primeros Pasos

### Hola Mundo (`hello.cpp`)

```cpp
#include <iostream>

int main() {
    std::cout << "Hola Algoritmos y Programación\n";
    return 0;
}
```

Compilación y ejecución desde terminal con `g++`:

```bash
g++ hello.cpp -o hello
./hello
# Salida: Hola Algoritmos y Programación
```

### Variables y Constantes

```cpp
#include <iostream>
#include <string>

int numero = 5;        // Entero
float f = 0.95f;       // Decimal (precisión simple)
double PI = 3.14159;   // Decimal (doble precisión)
char si = 'S';         // Carácter individual (comillas simples)
std::string s = "AyP"; // Cadena de texto (requiere <string>)
bool correcto = true;  // Booleano (true / false)

// Constantes
const float TASA = 0.8f;

// Inicialización uniforme (desde C++11)
int edad{25};
std::cout << edad; // Imprime 25
```

### Tipos de Datos Primitivos

| Tipo | Tamaño típico | Rango / Notas |
| --- | --- | --- |
| `int` | 4 bytes | `-2³¹` a `2³¹ - 1` |
| `float` | 4 bytes | Decimal de precisión simple (~7 dígitos) |
| `double` | 8 bytes | Decimal de doble precisión (~15 dígitos) |
| `char` | 1 byte | `-128` a `127` (o `0` a `255` si es sin signo) |
| `bool` | 1 byte | `true` / `false` |
| `void` | N/A | Ausencia de tipo / sin retorno |
| `wchar_t` | 2 o 4 bytes | Carácter ancho (Unicode dependiente de plataforma) |

### Entrada de Usuario (`std::cin` / `std::cout`)

```cpp
#include <iostream>

int num;
std::cout << "Ingresá un número: ";
std::cin >> num;
std::cout << "Ingresaste: " << num << '\n';
```

### Intercambio (`std::swap`)

```cpp
#include <iostream>
#include <utility> // std::swap (también disponible vía <algorithm> / <iostream> en algunos compiladores)

int a = 5, b = 10;
std::swap(a, b);
std::cout << "a=" << a << ", b=" << b; // Salida: a=10, b=5
```

### Comentarios

```cpp
// Comentario de una sola línea en C++

/*
   Comentario de múltiples líneas
   en C++
*/
```

### Referencias (`&`)

```cpp
int i = 1;
int& ri = i; // ri es una referencia (alias) de i: apuntan a la misma dirección de memoria

ri = 2; // i también cambia a 2
std::cout << "i=" << i << '\n';

i = 3; // ri también refleja 3
std::cout << "ri=" << ri << '\n';
```

### `using namespace std`

Permite usar directamente los nombres de la biblioteca estándar (`cout`, `cin`, `string`, `endl`, etc.) sin repetir el prefijo `std::` en cada línea:

```cpp
#include <iostream>
#include <string>

using namespace std;

int main() {
    string nombre = "AyP";
    cout << "Hola " << nombre << endl;
    return 0;
}
```

> **Convención del cheatsheet:** A partir de esta sección, **todos los ejemplos omiten `std::`** y suponen que el programa ya incluye `using namespace std;`. En proyectos grandes suele preferirse escribir `std::` explícito para evitar colisiones de nombres.

## Arreglos (Arrays)

### Declaración de Arreglos Estáticos

```cpp
#include <iostream>

int notas[3]; // Declaración sin inicializar
notas[0] = 92;
notas[1] = 97;
notas[2] = 98;

// Declarar e inicializar
int notasCompletas[3] = {92, 97, 98};

// Con miembros faltantes (se completan con 0)
int notasParciales[3] = {92, 97};
cout << notasParciales[2]; // Salida: 0
```

### Acceso y Manipulación

```text
┌─────┬─────┬─────┬─────┬─────┬─────┐
| 92  | 97  | 98  | 99  | 98  | 94  |
└─────┴─────┴─────┴─────┴─────┴─────┘
   0     1     2     3     4     5
```

```cpp
#include <iostream>

int notas[6] = {92, 97, 98, 99, 98, 94};

cout << notas[0]; // Imprime el primer elemento (92)
notas[1] = 99;         // Modifica el segundo elemento
cin >> notas[2];  // Lee un valor del usuario en el índice 2
```

### Recorrido y Visualización

```cpp
#include <iostream>
#include <iterator> // size (C++17)

char ref[5] = {'R', 'e', 'f'};

// Bucle basado en rango (C++11)
for (char c : ref) {
    if (c != '\0') cout << c;
}

// Bucle for tradicional usando cantidad de elementos (funciona para cualquier tipo)
for (size_t i = 0; i < size(ref); ++i) {
    if (ref[i] != '\0') cout << ref[i];
}
```

> **Nota:** `sizeof(arr)` devuelve el tamaño en **bytes**, no en cantidad de elementos. Para arreglos de `int`/`double` usá `size(arr)` (C++17) o `sizeof(arr) / sizeof(arr[0])` (en funciones recordá pasar el tamaño lógico como parámetro).

### Arreglos Multidimensionales (Matrices)

```text
     j0   j1   j2   j3   j4   j5
   ┌────┬────┬────┬────┬────┬────┐
i0 | 1  | 2  | 3  | 4  | 5  | 6  |
   ├────┼────┼────┼────┼────┼────┤
i1 | 6  | 5  | 4  | 3  | 2  | 1  |
   └────┴────┴────┴────┴────┴────┘
```

```cpp
#include <iostream>

int x[2][6] = {
    {1, 2, 3, 4, 5, 6},
    {6, 5, 4, 3, 2, 1},
};

for (int i = 0; i < 2; ++i) {
    for (int j = 0; j < 6; ++j) {
        cout << x[i][j] << " ";
    }
}
// Salida: 1 2 3 4 5 6 6 5 4 3 2 1
```

## Condicionales y Operadores

### `if` / `else`

```cpp
#include <iostream>

int numero = 16;

if (numero % 2 == 0) {
    cout << "par";
} else {
    cout << "impar";
}
// Salida: par
```

### `else if`

```cpp
#include <iostream>

int puntaje = 99;

if (puntaje == 100) {
    cout << "Sobresaliente";
} else if (puntaje >= 90) {
    cout << "Excelente";
} else if (puntaje >= 80) {
    cout << "Muy bien";
} else if (puntaje >= 70) {
    cout << "Bien";
} else if (puntaje >= 60) {
    cout << "Aprobado";
} else {
    cout << "Revisar";
}
```

### Operadores Relacionales

| Operador | Significado |
| --- | --- |
| `a == b` | `a` es igual a `b` |
| `a != b` | `a` es distinto de `b` |
| `a < b` | `a` es menor que `b` |
| `a > b` | `a` es mayor que `b` |
| `a <= b` | `a` es menor o igual que `b` |
| `a >= b` | `a` es mayor o igual que `b` |

### Operadores de Asignación

| Ejemplo | Equivalente |
| --- | --- |
| `a += b` | `a = a + b` |
| `a -= b` | `a = a - b` |
| `a *= b` | `a = a * b` |
| `a /= b` | `a = a / b` |
| `a %= b` | `a = a % b` |

### Operadores Lógicos

| Ejemplo | Significado |
| --- | --- |
| `exp1 && exp2` | Ambas son verdaderas (*AND*) |
| `exp1 \|\| exp2` | Al menos una es verdadera (*OR*) |
| `!exp` | `exp` es falsa (*NOT*) |

### Operadores Bitwise (Bit a Bit)

| Operador | Descripción |
| --- | --- |
| `a & b` | AND binario |
| `a \| b` | OR binario |
| `a ^ b` | XOR binario |
| `~a` | Complemento a uno (NOT binario) |
| `a << b` | Desplazamiento binario a la izquierda |
| `a >> b` | Desplazamiento binario a la derecha |

### Operador Ternario

```text
             ┌── Verdadero ──┐
resultado = condición ? exp1 : exp2;
             └──────── Falso ────────┘
```

```cpp
#include <iostream>

int x = 3, y = 5;
int max = (x > y) ? x : y;
cout << max << endl; // Salida: 5
```

Equivalente con `if / else`:

```cpp
int x = 3, y = 5, max;
if (x > y) {
    max = x;
} else {
    max = y;
}
cout << max << endl; // Salida: 5
```

### `switch`

```cpp
#include <iostream>

int num = 2;

switch (num) {
    case 0:
        cout << "Cero";
        break;
    case 1:
        cout << "Uno";
        break;
    case 2:
        cout << "Dos";
        break;
    case 3:
        cout << "Tres";
        break;
    default:
        cout << "Otro valor";
        break;
}
```

## Bucles

### `while`

```cpp
int i = 0;
while (i < 6) {
    cout << i++;
}
// Salida: 012345
```

### `do-while`

```cpp
int i = 1;
do {
    cout << i++;
} while (i <= 5);
// Salida: 12345
```

### `for` y Variaciones

```cpp
for (int i = 0; i < 10; i++) {
    cout << i << '\n';
}

// Múltiples variables de control
for (int i = 0, j = 2; i < 3; i++, j--) {
    cout << "i=" << i << ",j=" << j << ";";
}
// Salida: i=0,j=2;i=1,j=1;i=2,j=0;
```

### `continue`

```cpp
for (int i = 0; i < 10; i++) {
    if (i % 2 == 0) {
        continue; // Salta los números pares
    }
    cout << i;
}
// Salida: 13579
```

### `break`

```cpp
#include <iostream>

int password = 0, intentos = 0;
while (password != 1234) {
    if (intentos++ >= 3) {
        cout << "Bloqueado!\n";
        break;
    }
    cout << "Contraseña: ";
    cin >> password;
}
```

### Bucles Infinitos

```cpp
while (true) {
    cout << "bucle infinito\n";
}

for (;;) {
    cout << "bucle infinito\n";
}
```

> **Cuidado:** Evitá depender de `for (int i = 1; i > 0; i++)`: el desbordamiento de un entero con signo (`int`) es comportamiento indefinido (*Undefined Behavior*) en C++.

### Bucle Basado en Rango (C++11)

```cpp
#include <iostream>
#include <string>

for (int n : {1, 2, 3, 4, 5}) {
    cout << n << " ";
}
// Salida: 1 2 3 4 5

string texto = "AyP";
for (char c : texto) {
    cout << c << " ";
}
// Salida: A y P
```

### `for_each` (C++11)

```cpp
#include <algorithm> // for_each
#include <iostream>

int main() {
    auto imprimir = [](int num) { cout << num << '\n'; };

    const int N = 4;
    int arr[N] = {1, 2, 3, 4};
    for_each(arr, arr + N, imprimir);
    return 0;
}
```

## Funciones

### Declaración (Prototipo), Definición y Llamada

```cpp
#include <iostream>

void saludar(); // Prototipo (declaración)

int main() {
    saludar(); // Llamada
    return 0;
}

void saludar() { // Definición
    cout << "¡Hola desde C++!\n";
}
```

### Argumentos y Valor de Retorno

```cpp
#include <iostream>

int sumar(int a, int b) {
    return a + b;
}

int main() {
    cout << sumar(10, 20); // Salida: 30
    return 0;
}
```

### Sobrecarga de Funciones

```cpp
#include <iostream>
#include <string>

void mostrar(const string& a, const string& b) {
    cout << a << " " << b;
}

void mostrar(const string& a) {
    cout << a;
}

void mostrar(int a) {
    cout << a;
}
```

### Funciones de la Biblioteca Estándar (`<cmath>`)

```cpp
#include <cmath>
#include <iostream>

int main() {
    cout << sqrt(9); // Salida: 3
    return 0;
}
```

## Varios

### Secuencias de Escape

| Secuencia | Carácter |
| --- | --- |
| `\b` | Retroceso (*backspace*) |
| `\f` | Salto de página (*form feed*) |
| `\n` | Nueva línea (*newline*) |
| `\r` | Retorno de carro (*carriage return*) |
| `\t` | Tabulación horizontal |
| `\v` | Tabulación vertical |
| `\\` | Barra invertida |
| `\'` | Comilla simple |
| `\"` | Comilla doble |
| `\?` | Signo de interrogación |
| `\0` | Carácter nulo |

### Palabras Reservadas (`Keywords`)

Referencia al catálogo completo en [cppreference.com — C++ keywords](https://en.cppreference.com/w/cpp/keyword):

`alignas` · `alignof` · `and` · `and_eq` · `asm` · `auto` · `bitand` · `bitor` · `bool` · `break` · `case` · `catch` · `char` · `char8_t` · `char16_t` · `char32_t` · `class` · `compl` · `concept` · `const` · `consteval` · `constexpr` · `constinit` · `const_cast` · `continue` · `co_await` · `co_return` · `co_yield` · `decltype` · `default` · `delete` · `do` · `double` · `dynamic_cast` · `else` · `enum` · `explicit` · `export` · `extern` · `false` · `float` · `for` · `friend` · `goto` · `if` · `inline` · `int` · `long` · `mutable` · `namespace` · `new` · `noexcept` · `not` · `not_eq` · `nullptr` · `operator` · `or` · `or_eq` · `private` · `protected` · `public` · `register` · `reinterpret_cast` · `requires` · `return` · `short` · `signed` · `sizeof` · `static` · `static_assert` · `static_cast` · `struct` · `switch` · `template` · `this` · `thread_local` · `throw` · `true` · `try` · `typedef` · `typeid` · `typename` · `union` · `unsigned` · `using` · `virtual` · `void` · `volatile` · `wchar_t` · `while` · `xor` · `xor_eq`

Identificadores contextuales: `final` · `override`

## Ver También

- [C++ Infographics & Cheat Sheets](https://hackingcpp.com/cpp/cheat_sheets.html) *(hackingcpp.com)*
- [C++ Reference](https://en.cppreference.com/w/) *(cppreference.com)*
- [LearnCpp.com — Tutorial de C++ Moderno](https://www.learncpp.com/) *(learncpp.com)*
