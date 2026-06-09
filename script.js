function calcular(){

    let nome = document.getElementById("nome").value;

    let banho =
        Number(document.getElementById("banho").value);

    let qtdBanhos =
        Number(document.getElementById("qtdBanhos").value);

    let louca =
        Number(document.getElementById("louca").value);

    let torneira =
        document.getElementById("torneira").value;

    let consumoBanho =
        banho * 9 * qtdBanhos;

    let consumoLouca =
        louca * 20;

    let consumoDentes;

    if(torneira === "sim"){
        consumoDentes = 2;
    }else{
        consumoDentes = 12;
    }

    let total =
        consumoBanho +
        consumoLouca +
        consumoDentes;

    let economia = 0;

    if(torneira === "nao"){
        economia += 10;
    }

    economia += qtdBanhos * 5 * 9;

    let classificacao = "";
    let medalha = "";

    if(total <= 150){

        classificacao =
        "<span class='verde'>Excelente Consumo</span>";

        medalha =
        "🥇 Guardião da Água";

    }

    else if(total <= 250){

        classificacao =
        "<span class='amarelo'>Consumo Moderado</span>";

        medalha =
        "🥈 Amigo do Meio Ambiente";

    }

    else{

        classificacao =
        "<span class='vermelho'>Consumo Elevado</span>";

        medalha =
        "🥉 Precisa Economizar";

    }

    let arvores =
        (economia * 365 / 1000).toFixed(1);

    document.getElementById("resultado").innerHTML =

    `
    <h3>Olá, ${nome}!</h3>

    <p>💧 Consumo diário estimado:
    <strong>${total.toFixed(0)} litros</strong></p>

    <p>🌱 Economia possível:
    <strong>${economia.toFixed(0)} litros por dia</strong></p>

    <p>🌳 Impacto ambiental:
    equivalente a aproximadamente
    <strong>${arvores}</strong>
    árvores preservadas ao ano.</p>

    <p>🏅 Medalha:
    <strong>${medalha}</strong></p>

    <p>📊 Classificação:
    ${classificacao}</p>
    `;
}