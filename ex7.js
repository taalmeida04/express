function tabuada(numero){

    let i = 1
    let resultado = ""

    while(i <= 10){
        resultado += numero + " x " + i + " = " + (numero * i) + "\n"
        i++
    }

    return resultado
}

export { tabuada }