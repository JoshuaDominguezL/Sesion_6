function comida() {
    return new Promise((resolve, reject) => {
        const estado = true

        if (estado) {
            resolve("Comida Lisa")
        }
        else {
            reject("Comida en Preparacion")
        }
    })
} comida()
    .then(prueba => console.log(prueba))
    .catch(error => console.log(error))

