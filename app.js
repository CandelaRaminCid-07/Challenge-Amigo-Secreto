// 1️⃣ Array para guardar los nombres de los amigos
let amigos = [];

// 2️⃣ Función para agregar amigos
function agregarAmigo() {
  const input = document.getElementById("amigo");
  const nombre = input.value.trim();

  // Validar que no esté vacío
  if (nombre === "") {
    alert("Por favor, inserte un nombre.");
    return;
  }

  // Agregar al array y limpiar el campo
  amigos.push(nombre);
  input.value = "";

  // Actualizar la lista visible
  mostrarLista();
}

// 3️⃣ Función para mostrar la lista en el HTML
function mostrarLista() {
  const lista = document.getElementById("listaAmigos");
  lista.innerHTML = ""; // limpiar antes de volver a pintar

  for (let i = 0; i < amigos.length; i++) {
    const li = document.createElement("li");
    li.textContent = amigos[i];
    lista.appendChild(li);
  }
}

// 4️⃣ Función para sortear un amigo al azar
function sortearAmigo() {
  if (amigos.length === 0) {
    alert("No hay amigos en la lista para sortear.");
    return;
  }

  const indice = Math.floor(Math.random() * amigos.length);
  const resultado = amigos[indice];

  // Mostrar el resultado en el elemento correspondiente
  document.getElementById("resultado").innerHTML =
    "El amigo secreto es: <strong>" + resultado + "</strong>";
}
