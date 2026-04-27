let valor;
valor = Number(prompt("insira o valor da compra: "));

if (isNaN(valor)) {

    alert("voce não digitou um número!")

}
else{

    if (valor >= 150) {

        let desc;
        desc = Number(valor * 0.02);
        let vdesc;
        vdesc = Number(valor * 0.98);

        alert ("voce recebeu um desconto de " + desc.toFixed(2)+ "reais");
        alert ("o valor do produto com desconto é igual a " + vdesc.toFixed(2) + "reais");

    }
    else {

        let cashback;
        cashback = Number(valor * 0.02;)

        if (valor == 1) {
            alert ("o valor do produto é igul a" + valor + "real, com isso voce recebeu um cashbak de" + cashback.toFixed(2) + "reais");

        }
        else {

            if (cashback == 1) {

                alert("o valor do produto é igual a " + valor + "reais, com isso voce recebeu um cashback de " + cashback.toFixed(2) + "reais");
           
            }
            else {
                alert("o valor do produto é igual a " + valor + " reais, com isso voce recebeu um cashback de " + cashback.toFixed(2) + " reais");
            }
        }
    }
}