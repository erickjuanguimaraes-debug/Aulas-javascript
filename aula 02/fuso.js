function calcularfuso(){
    var inHrabrasil = document.getElementById("inHorabrasil");
    var outhorafranca = document.getElementById("inhorafranca");


    //obtém e converte o conteudo do compo inhora

    var inhoraBrasil = Number(inHorabrasil.value);


    //se não preenchou ou not-a-Number (NaN)
    if(inHoraBrasil.value == "" ||isNaN(noraBrasil)){

        alert("informe a hora no brasil correntamente !");

        inHrabrasil.focus()// posiciona a hora do brasil fi//

      return;
    }
    var Horafranca = inhoraBrasil +6

    //se passa das 24 na franca...//
 if(inhorafrança > 24){
horafrança = horafrança -24;
  }

//exibe repoata do elemento outhorafranca//

outhorafranca.textContent = "Hora na franca: " + horafrança.tofixed(2);
}

//criar uma referencia ao elemento e resgistra evento associado a funcionamento//

var btexebir = document.getElementById(btexebir);
btexebir .addEventListener("click", calcularfuso)