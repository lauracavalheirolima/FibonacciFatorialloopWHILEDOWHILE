// 1. Sequência de Fibonacci utilizando WHILE

const entrada = prompt("Quantos termos da Sequência de Fibonacci deseja exibir?");
const N = Number(entrada);

if (!Number.isSafeInteger(N) || N < 0) {
  console.log("Erro: Digite um número inteiro não negativo.");
} else {
  let primeiro = 0;
  let segundo = 1;
  let contador = 0;
  const sequencia = [];

  while (contador < N) {
    sequencia.push(primeiro);

    const proximo = primeiro + segundo;
    primeiro = segundo;
    segundo = proximo;

    contador++;
  }

  console.log(`Os primeiros ${N} termos da Sequência de Fibonacci:`);
  console.log(sequencia.join(", "));
}
