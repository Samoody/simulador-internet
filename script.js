const campoNome = document.getElementById("nome");
const selectPlano = document.getElementById("plano");
const selectAdicional = document.getElementById("adicional");
const formulario = document.getElementById("formulario");
const botaoLimpar = document.getElementById("limpar");
const resultado = document.getElementById("resultado");

function formatarReal(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const nome = campoNome.value.trim();
    const valorPlano = selectPlano.value;
    const valorAdicional = selectAdicional.value;

    if (nome === "" || valorPlano === "" || valorAdicional === "") {
        resultado.textContent = "Erro: preencha todos os campos antes de simular.";
        resultado.style.color = "red";
        return;
    }

    const nomePlano = selectPlano.selectedOptions[0].text;
    const nomeAdicional = selectAdicional.selectedOptions[0].text;
    const total = Number(valorPlano) + Number(valorAdicional);

    resultado.textContent =
        "Simulação realizada com sucesso!\n\n" +
        "Cliente: " + nome + "\n" +
        "Plano: " + nomePlano + "\n" +
        "Serviço adicional: " + nomeAdicional + "\n\n" +
        "Valor mensal total: " + formatarReal(total);

    resultado.style.color = "green";
});

botaoLimpar.addEventListener("click", function () {
    formulario.reset();
    resultado.textContent = "";
    resultado.style.color = "";
});
