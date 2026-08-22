const categorias = ['Estudio', 'Trabajo', 'Personal'];
// Array
let tareas = [];
let siguienteId = 1; //contador
//Diccionario clave:categoria ;valor : id de tareasCategoria
let tareasPorCategoria = {};
for (let i = 0; i < categorias.length; i++) {
  tareasPorCategoria[categorias[i]] = [];
}

function agregarTarea(titulo, descripcion, categoria) {
  let tarea = {
    id: siguienteId,
    titulo: titulo,
    descripcion: descripcion,
    categoria: categoria,
    completada: false //empieza como pendiente
  };

  tareas.push(tarea);                              
  tareasPorCategoria[categoria].push(tarea.id);     
  siguienteId = siguienteId + 1;                   
  return tarea;
}

function obtenerTareas(tipo) {
  let resultado = [];

  for (let i = 0; i < tareas.length; i++) {
    let t = tareas[i];

    if (tipo === 'pendiente' && t.completada === true) {
      continue;
    }
    if (tipo === 'completada' && t.completada === false) {
      continue;
    }

    resultado.push(t);
  }

  return resultado;
}

function marcarCompletada(id) {
  for (let i = 0; i < tareas.length; i++) {
    if (tareas[i].id === id) {
      if (tareas[i].completada === true) {
        return 'ya_completada';
      }
      tareas[i].completada = true;
      return 'ok';
    }
  }
  return 'no_existe';
}


function obtenerTareasPorCategoria(categoria) {
  let ids = tareasPorCategoria[categoria];
  let resultado = [];

  for (let i = 0; i < ids.length; i++) {
    let idBuscado = ids[i];

    for (let j = 0; j < tareas.length; j++) {
      if (tareas[j].id === idBuscado) {
        resultado.push(tareas[j]);
      }
    }
  }

  return resultado;
}

module.exports = {
  categorias: categorias,
  agregarTarea: agregarTarea,
  obtenerTareas: obtenerTareas,
  marcarCompletada: marcarCompletada,
  obtenerTareasPorCategoria: obtenerTareasPorCategoria
};