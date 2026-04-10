function operadoresaritmeticos (){

    let produto = 150.00;
    let quantidade = 2;
    let desconto = 8.50;

    let resultadofinal = (produto * quantidade) - desconto;

    return "O valor final é: R$ " + resultadofinal;
}

export { operadoresaritmeticos }