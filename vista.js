// Muestra el menu principal 
function mostrarMenu() {
  console.log('');
  console.log('========================================');
  console.log('           GESTOR DE TAREAS');
  console.log('========================================');
  console.log('1. Agregar tarea');
  console.log('2. Listar tareas pendientes');
  console.log('3. Listar tareas completadas');
  console.log('4. Listar todas las tareas');
  console.log('5. Marcar tarea como completada');
  console.log('6. Listar tareas por categoria');
  console.log('7. Salir');
  console.log('========================================');
}

// Muestra una lista numerada de categorias.
function mostrarListaCategorias(categorias) {
  console.log('Elige una categoria:');
  for (let i = 0; i < categorias.length; i++) {
    console.log((i + 1) + '. ' + categorias[i]);
  }
}

// Muestra una lista de tareas con un titulo arriba.
function mostrarTareas(lista, titulo) {
  console.log('');
  console.log('--- ' + titulo + ' ---');

  if (lista.length === 0) {
    console.log('No hay tareas para mostrar.');
    return;
  }

  for (let i = 0; i < lista.length; i++) {
    let t = lista[i];

    let estado = 'Pendiente';
    if (t.completada === true) {
      estado = 'Completada';
    }

    console.log('[' + t.id + '] ' + t.titulo + ' - Categoria: ' + t.categoria + ' - Estado: ' + estado);
  }
}

module.exports = {
  mostrarMenu: mostrarMenu,
  mostrarListaCategorias: mostrarListaCategorias,
  mostrarTareas: mostrarTareas
};