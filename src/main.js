import { stdin, stdout } from "process"; //standardIn E standardOut -> entrada padrão e saída padrão
import { createInterface } from "node:readline/promises";

import { adicao } from "./services/adicao.js";
import { subtracao } from "./services/subtracao.js";
import { divisao } from "./services/divisao.js";
import { multiplicacao } from "./services/multiplicacao.js";

function validarCasasDecimais(valor) {
  const qtdCasasDecimais = 2;
  const valorTratado = valor.trim();

  if (isNaN(valorTratado)) {
      throw new Error(`Valor ${valorTratado} inválido. Informe somente números.`);
    }  
  
  if (valorTratado.includes(".")) {
    const casas = valorTratado.split(".");
    const decimais = casas[1];

    if (decimais.length > qtdCasasDecimais) {
      throw new Error(`O valor ${valor} possui mais que ${qtdCasasDecimais} decimais.`);
    }
  }
  
  return Number(valorTratado);
}

async function main() {
  const interfaceConsole = createInterface(stdin, stdout);
  
  try {

    const respostaOperacao = await interfaceConsole.question(
      "Digite a operação desejada (+, -, * ou /):\n", // \n - Quebra de linha
    );

    const aString = await interfaceConsole.question(
      "Digite o primeiro número: \n",
    );
    const bString = await interfaceConsole.question(
      "Digite o segundo número: \n",
    ); // string -> texto

  
    if (aString.trim() === "" || bString.trim() === "") {
      throw new Error("Os valores devem ser informados.");
    }
    
    const a = validarCasasDecimais(aString);
    const b = validarCasasDecimais(bString);

    //a = Number(aString); 
    //b = Number(bString);     

    // 1- Fazer a transformação para número -> Caso o usuário não digite um número, jogue um erro          

    let resposta;

    switch (respostaOperacao) {
      case "+":
        resposta = adicao(a, b);        
        break;
      case "-":        
        resposta = subtracao(a, b);
        break;
      case "*":
        resposta = multiplicacao(a, b);
        break;
      case "/":
        if (b === 0) {
          throw new Error("Divisão por zero não pode ser realizada.");
        }
        resposta = divisao(a, b);
        break;

      default:
        throw new Error(`Operação "${respostaOperacao}" não suportada.`);
    }
    
    console.log(`Resposta da operação: ${a} ${respostaOperacao} ${b} = ${resposta}`);

  } catch (erro) {
    console.log("Erro:", erro.message);
    
  } finally {
    interfaceConsole.close();
  }
}

main().catch(console.log);