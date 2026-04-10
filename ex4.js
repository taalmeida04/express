function operadoreslogicos(idade, convite){

    if(idade >= 18 && convite === "sim"){
        return "Entrada permitida"
    } else {
        return "Entrada negada"
    }

}

export { operadoreslogicos }