// 2. Cálculo de Fatorial utilizando DO-WHILE

const numero = Number(prompt("Digite um número inteiro não negativo para calcular o fatorial:"));

if (!Number.isSafeInteger(numero) || numero < 0) {
  console.log("Erro: Digite um número inteiro não negativo.");
} else {
  let fatorial = 1;
  let contador = numero;

  // O fatorial de 0 é 1. Para numero = 0, o laço não precisa multiplicar.
  while (contador >= 1) {
    fatorial = fatorial * contador;
    contador--;
  }

  console.log(`O fatorial de ${numero} é: ${fatorial}`);
}
