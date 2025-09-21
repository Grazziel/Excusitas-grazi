
let who = ['Mi vecino', 'El profesor', 'Un extraterrestre', 'Mi gato', 'El repartidor'];
let action = ['tiró', 'escondió', 'quemó', 'olvidó', 'perdió'];
let what = ['mis llaves', 'mi mochila', 'los apuntes', 'la bici', 'mi sandwich'];
let when = ['esta mañana', 'ayer por la noche', 'cuando iba al trabajo', 'en medio de la clase', 'durante la siesta'];

function randomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

window.onload = () => {
  document.getElementById("excuse").innerHTML =
    `${randomElement(who)} ${randomElement(action)} ${randomElement(what)} ${randomElement(when)}.`;
};