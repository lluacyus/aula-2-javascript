
   function calcularMedia() {
    // Cria uma referência aos elementos da página
    var inNome = document.getElementById("inNome");
    var inNota1 = document.getElementById("inNota1");
    var inNota2 = document.getElementById("inNota2");
    var outMedia = document.getElementById("outMedia");
    var outSituacao = document.getElementById("outSituacao");

    // Obtém os conteúdos dos campos
    var nome = inNome.value;
    var nota1 = Number(inNota1.value);
    var nota2 = Number(inNota2.value);

    // Cálculo da média
    var media = (nota1 + nota2) / 2;

    // Apresenta a média formatada com 1 casa decimal
    outMedia.textContent = "Média das notas: " + media.toFixed(1);

    // Condição corrigida: o 7 (ou 6) fica dentro dos parênteses
    if (media >= 7) {
        outSituacao.textContent = "Parabéns " + nome + "! Você está Aprovado(a).";
        outSituacao.style.color = "blue";
    } else {
        outSituacao.textContent = "Ops " + nome + "... Infelizmente você está Reprovado(a).";
        outSituacao.style.color = "red";
    }
}

// Correção: getElementById (com 'I' maiúsculo)
var btResultado = document.getElementById("btResultado");

// Registra o evento
btResultado.addEventListener("click", calcularMedia);