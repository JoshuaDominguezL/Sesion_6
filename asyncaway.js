function comida() {
    return new Promise((resolve, reject) => {
        const estado = true

        if (estado) {
            resolve("Comida Lista")
        }
        else {
            reject("Comida en Preparacion")
        }
    })
}

async function pagar() {
    try {
        const intento = await comida();
        console.log(intento)
    }
    catch (err) {
        console.log(err)
    }

}

pagar();