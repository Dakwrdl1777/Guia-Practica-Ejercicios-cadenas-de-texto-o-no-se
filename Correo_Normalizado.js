const readline = require('readline');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

rl.question('Ingresa tu correo electrónico: ', (entrada) => {
  const normalizado = entrada.trim().toLowerCase();
  const esGmail = normalizado.endsWith('@gmail.com');

  console.log(`\nCorreo normalizado: ${normalizado}`);
  console.log(`¿Pertenece a @gmail.com?: ${esGmail ? 'Sí' : 'No'}`);
  rl.close();
});