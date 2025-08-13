const readline = require('readline');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

rl.question('Ingresa tu nombre completo: ', (entrada) => {
  const limpio = entrada.trim();                 // sin espacios al inicio/fin
  const sinEspacios = limpio.replace(/\s+/g, ''); // quita TODOS los espacios internos
  const cantidad = sinEspacios.length;

  console.log(`\nNombre sin espacios extremos: "${limpio}"`);
  console.log(`Cantidad de caracteres (sin ningún espacio): ${cantidad}`);
  rl.close();
});