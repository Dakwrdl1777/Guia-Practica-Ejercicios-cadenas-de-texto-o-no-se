const readline = require('readline');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

rl.question('Ingresa el código: ', (codigo) => {
  const limpio = codigo.trim();
  const ultimos4 = limpio.slice(-4); // si tiene menos de 4, devuelve todo
  console.log(`\nÚltimos 4 caracteres: ${ultimos4}`);
  rl.close();
});