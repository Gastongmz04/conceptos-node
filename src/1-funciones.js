//crear un programa que reciba dos argumentos y genere un numero aleatorio entre esos dos valores.

function getRandomIntInclusive(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1) + min);
}

const argumentos = process.argv.slice(2);

let min = 1;
let max = 100;

if (argumentos.length >= 2) {
  const minParseado = parseInt(argumentos[0]);
  const maxParseado = parseInt(argumentos[1]);

  if (!isNaN(minParseado) && !isNaN(maxParseado)) {
    min = minParseado;
    max = maxParseado;
  } else {
    console.log(
      "No se pudo usar los numero ingresados por el usuario, en su lugar crearemos el numero con valores del 1 al 100"
    );
  }
}
//};

console.log("El número aleatorio creado es:", getRandomIntInclusive(min, max));
