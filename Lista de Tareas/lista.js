class Tarea {
	
	constructor(id, descripcion, fechaVencimiento) {
	  this.id = id;
	  this.descripcion = descripcion;
	  this.completada = false;
	  this.fechaVencimiento = new Date(fechaVencimiento); 
	  this.fechaVencimiento.setHours(0, 0, 0, 0); 
	}
  }
  
    
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  

  const sumarDias = (fecha, dias) => {
	  const resultado = new Date(fecha);
	  resultado.setDate(resultado.getDate() + dias);
	  return resultado.toISOString().split('T'); 
  };
  
  
  const listaDeTareas = [
	new Tarea(1, "Revisar código JS", sumarDias(hoy, 0)), 
	new Tarea(2, "Comprar regalos", sumarDias(hoy, 3)), 
	new Tarea(3, "Planear vacaciones", sumarDias(hoy, 7)),
	new Tarea(4, "Llamar al médico", sumarDias(hoy, 10)),
  ];
  
  

  function obtenerClaseColor(fechaVencimiento, completada) {
	  if (completada) return ''; // No aplicar color si ya está completada
  
	  const hoy = new Date();
	  hoy.setHours(0, 0, 0, 0); 
	  const vencimiento = new Date(fechaVencimiento);
	  vencimiento.setHours(0, 0, 0, 0);
  
	  const diffTime = vencimiento.getTime() - hoy.getTime();
	  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
	  if (diffDays <= 0) { return 'rojo'; } else if (diffDays <= 3) { return 'naranja'; } else if (diffDays <= 7) { return 'amarillo'; }
	  return ''; 
  }
  
  

  function renderizarLista(filtroFn = () => true) {
	  const listaDeTareasElement = document.getElementById("tareas-lista");
	  listaDeTareasElement.innerHTML = ''; 
  
	  const tareasFiltradas = listaDeTareas.filter(filtroFn);
  
	  tareasFiltradas.forEach(tarea => {
		  const tareaElement = document.createElement("li");
		  
		  const claseColor = obtenerClaseColor(tarea.fechaVencimiento, tarea.completada);
		  if (claseColor) {
			  tareaElement.classList.add(claseColor);
		  }
  
		  const fechaFormato = tarea.fechaVencimiento.toLocaleDateString();
		  const estadoTexto = tarea.completada ? 'Sí' : 'No';
  

		  let botonesHTML = '';
		  if (tarea.completada) {

			  botonesHTML += `<button onclick="marcarComoPendiente(${tarea.id})">Marcar como pendiente</button>`;
		  } else {

			  botonesHTML += `<button onclick="marcarTareaComoCompletada(${tarea.id})">Marcar como completada</button>`;
		  }
		  
		  botonesHTML += `<button onclick="eliminarTarea(${tarea.id})">Eliminar</button>`;
  
  
		  tareaElement.innerHTML = 
			  `Tarea ${tarea.id}: ${tarea.descripcion} (Vence: ${fechaFormato}) (Completada: ${estadoTexto})` +
			  botonesHTML; 
  
		  listaDeTareasElement.appendChild(tareaElement);
	  });
  }
  
  function mostrarTareas() {
	  renderizarLista();
  }
  
  function mostrarCompletadas() {
	  renderizarLista(tarea => tarea.completada === true);
  }
  
  function mostrarPendientes() {
	  renderizarLista(tarea => tarea.completada === false);
  }
  

  function agregarTarea() {

	  const descripcionInput = document.getElementById('descripcion-tarea');
	  const vencimientoInput = document.getElementById('vencimiento-tarea');
	  const descripcion = descripcionInput.value;
	  const vencimiento = vencimientoInput.value;
  
	  if (descripcion === "" || vencimiento === "") {
		  alert("Por favor, ingrese descripción y fecha de vencimiento.");
		  return;
	  }
  
	  const nuevoId = listaDeTareas.length > 0 ? listaDeTareas[listaDeTareas.length - 1].id + 1 : 1;
	  
	  const nuevaTarea = new Tarea(nuevoId, descripcion, vencimiento);
	  listaDeTareas.push(nuevaTarea);
	  
	  descripcionInput.value = '';
	  vencimientoInput.value = '';
  
	  mostrarTareas();
  }
  

  function marcarTareaComoCompletada(id) {
	  const tarea = listaDeTareas.find((t) => t.id === id);
	  if (tarea) {
		  tarea.completada = true;
	  }

	  actualizarVistaActual(); 
  }
  

  function marcarComoPendiente(id) {
	  const tarea = listaDeTareas.find((t) => t.id === id);
	  if (tarea) {
		  tarea.completada = false;
	  }

	  actualizarVistaActual(); 
  }
  

  let vistaActual = 'todas'; 
  function actualizarVistaActual() {
	  if (vistaActual === 'completadas') mostrarCompletadas();
	  else if (vistaActual === 'pendientes') mostrarPendientes();
	  else mostrarTareas();
  }

  function mostrarTareas() { vistaActual = 'todas'; renderizarLista(); }
  function mostrarCompletadas() { vistaActual = 'completadas'; renderizarLista(tarea => tarea.completada === true); }
  function mostrarPendientes() { vistaActual = 'pendientes'; renderizarLista(tarea => tarea.completada === false); }
  
  
  
  function eliminarTarea(id) {
	  const confirmacion = confirm("¿Estás seguro de que quieres eliminar esta tarea?");
	  
	  if (confirmacion === true) {
		  const index = listaDeTareas.findIndex((t) => t.id === id);
		  if (index !== -1) {
			  listaDeTareas.splice(index, 1);
		  }
		  mostrarTareas();
	  }
  }
  