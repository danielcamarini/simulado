let resposta = document.getElementById(`resposta`)

function calVolumeCil(raio, alturaCil){
    const PI = 3.14

    return PI * raio * raio * alturaCil
}

function calVolumeBariil(altura, y, z){
    const PI = 3.14

    return [(PI * altura) / 12] * (2 * y * y * z * z)
}

function custoGarrafa(volumeGarrafa){
    let preco = 0.02

    return  volumeGarrafa * preco

}

function precoNoBarril(){
    return 1.000000 * 0.02
}

function custoBarril(calVolumeBariil, precoNoBarril){
    return calVolumeBariil * precoNoBarril
}

function principal(){

    let raio = Number(document.getElementById(`raio`).value)
    let alturaCil = Number(document.getElementById(`alturaCil`).value)
    let altura = Number(document.getElementById(`altura`).value)
    let y = Number(document.getElementById(`y`).value)
    let z = Number(document.getElementById(`z`).value)
    let tipo = document.getElementById(`tipo`).value

    let precoB = precoNoBarril()
    let calCil = calVolumeCil(raio, alturaCil)
    let calBariil = calVolumeBariil(altura, y, z)
    let custoG = custoGarrafa(calCil)
    let custoB = custoBarril(calBariil, precoB)

    resposta.innerHTML = ``

    if(tipo === `Garrafa`){
        console.log(`O preço da Garrafa é ${calCil.toFixed(2)} cm³ e o resto custo é ${custoG.toFixed(2)} cm³`)
        resposta.innerHTML += `O preço da Garrafa é ${calCil.toFixed(2)} cm³ e o resto custo é ${calBariil.toFixed(2)} cm³`
    }else if(tipo === `Barril`){
        console.log(`O volume do Barril é ${calBariil.toFixed(2)} m³ e o custo é ${custoB.toFixed(2)} m³`)
        resposta.innerHTML += `O volume do Barril é ${calBariil.toFixed(2)} m³ e o custo é ${custoB.toFixed(2)} m³`
    }else{
        console.log(`O valor informado não corresponde nem a Garrafa e nem o Barril!!!`)
    }
}

