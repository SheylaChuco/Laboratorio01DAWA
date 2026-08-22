// ==========================================================
// ARCHIVO: index.js
// ==========================================================
// Este es el punto de entrada del programa (el que se ejecuta
// con "node index.js"). Se encarga de:
//   1. Leer lo que el usuario escribe en consola (readline)
//   2. Pedirle datos a tareas.js
//   3. Pedirle a vista.js que muestre los resultados
//
// Es el unico archivo que conoce a los otros dos.
// ==========================================================
const readline = require('readline');
const tareasModulo = require('./tareas'); 
const vista = require('./vista');         

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function menuPrincipal() {
  vista.mostrarMenu();

  rl.question('Elige una opcion: ', function (opcion) {
    console.log('');

    if (opcion === '1') {
      agregarTarea();
    } else if (opcion === '2') {
      vista.mostrarTareas(tareasModulo.obtenerTareas('pendiente'), 'Tareas pendientes');
      menuPrincipal();
    } else if (opcion === '3') {
      vista.mostrarTareas(tareasModulo.obtenerTareas('completada'), 'Tareas completadas');
      menuPrincipal();
    } else if (opcion === '4') {
      vista.mostrarTareas(tareasModulo.obtenerTareas('todas'), 'Todas las tareas');
      menuPrincipal();
    } else if (opcion === '5') {
      marcarCompletada();
    } else if (opcion === '6') {
      listarPorCategoria();
    } else if (opcion === '7') {
      console.log('Hasta luego!');
      rl.close(); // cierra la interfaz de lectura y termina el programa
    } else {
      console.log('Opcion invalida, intenta de nuevo.');
      menuPrincipal();
    }
  });
}

function agregarTarea() {
  rl.question('Titulo de la tarea: ', function (titulo) {
    // Si  no escribio nada, se le vuelve a pedir
    if (titulo.trim() === '') {
      console.log('El titulo no puede estar vacio.');
      agregarTarea();
      return;
    }

    rl.question('Descripcion (opcional): ', function (descripcion) {
      console.log('');
      vista.mostrarListaCategorias(tareasModulo.categorias);

      rl.question('Numero de categoria: ', function (numero) {
        let indice = parseInt(numero) - 1;

        if (indice < 0 || indice >= tareasModulo.categorias.length) {
          console.log('Categoria invalida.');
          agregarTarea();
          return;
        }

        let categoriaElegida = tareasModulo.categorias[indice];

        let tarea = tareasModulo.agregarTarea(titulo, descripcion, categoriaElegida);

        console.log('');
        console.log('Tarea agregada con exito. Id: ' + tarea.id);

        menuPrincipal(); 
      });
    });
  });
}

function marcarCompletada() {
  vista.mostrarTareas(tareasModulo.obtenerTareas('pendiente'), 'Tareas pendientes');

  rl.question('Escribe el id de la tarea a completar: ', function (idTexto) {
    let id = parseInt(idTexto);
    let resultado = tareasModulo.marcarCompletada(id);

    if (resultado === 'ok') {
      console.log('Tarea marcada como completada.');
    } else if (resultado === 'ya_completada') {
      console.log('Esa tarea ya estaba completada.');
    } else {
      console.log('No existe una tarea con ese id.');
    }

    menuPrincipal();
  });
}

function listarPorCategoria() {
  vista.mostrarListaCategorias(tareasModulo.categorias);

  rl.question('Numero de categoria: ', function (numero) {
    let indice = parseInt(numero) - 1;

    if (indice < 0 || indice >= tareasModulo.categorias.length) {
      console.log('Categoria invalida.');
      menuPrincipal();
      return;
    }

    let categoriaElegida = tareasModulo.categorias[indice];
    let lista = tareasModulo.obtenerTareasPorCategoria(categoriaElegida);

    vista.mostrarTareas(lista, 'Tareas de ' + categoriaElegida);

    menuPrincipal();
  });
}

menuPrincipal();