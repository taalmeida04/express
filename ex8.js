function mostrarCPF(cpf){

    let i = 0
    let resultado = ""

    while(i < cpf.length){
        resultado += cpf[i] + " "
        i++
    }

    return "CPF digitado: " + resultado
}

export { mostrarCPF }