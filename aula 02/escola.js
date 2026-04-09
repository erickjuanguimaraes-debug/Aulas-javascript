function calcularMedia() {
  // referências
  var inNome = document.getElementById("inNome");
  var inNota1 = document.getElementById("inNota1");
  var inNota2 = document.getElementById("inNota2");
  var outSituacao = document.getElementById("outSituacao"); // corrigido
  var outMedia = document.getElementById("outMedia");

  // valores
  var nome = inNome.value;
  var nota1 = Number(inNota1.value);
  var nota2 = Number(inNota2.value);

  // média
  var media = (nota1 + nota2) / 2;

  // mostrar média
  outMedia.textContent = "A média das notas é: " + media.toFixed(1);

  // condição
  if (media >= 5) {
    outSituacao.textContent = "Parabéns " + nome + ", você foi aprovado!";
    
    outSituacao.style.color = "blue";
  } else {
    outSituacao.textContent = "Ops " + nome + ", você foi reprovado.";
    outSituacao.style.color = "red";
  }
}

// evento botão
var btResultado = document.getElementById("btResultado");
btResultado.addEventListener("click", calcularMedia);