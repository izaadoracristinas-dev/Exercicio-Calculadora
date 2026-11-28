function calcularDesconto() {

        // entrada de dados 
    let valorOriginal = document.getElementById("Valor").value;
    let desconto = document.getElementById("desconto").value;

    // processamento

    let valordesconto = (valorOriginal * desconto) / 100;
    let valorFinal = valorOriginal - valordesconto;


    // saida

    document.getElementById("resultado").textContent = "O valor final: " + valorFinal;

}


