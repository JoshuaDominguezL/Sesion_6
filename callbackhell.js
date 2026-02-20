function nombre1(callback) {
    callback("Joshua")
}

function nombre2(callback) {
    callback("Daniela")
}

function nombre3(callback) {
    callback("Yerson")
}

function nombre4(callback) {
    callback("Martin")
}

function nombre5(callback) {
    callback("Prieto")
}

nombre1((resultado) => {
    console.log(`Hola ${resultado}`)
    nombre2((resultado) => {
        console.log(`Hola ${resultado}`)
        nombre3((resultado) => {
            console.log(`Hola ${resultado}`)
            nombre4((resultado) => {
                console.log(`Hola ${resultado}`)
                nombre5((resultado) => {
                    console.log(`Hola ${resultado}`)
                })
            })
        })
    })
})


function pedirComida(callback) {
    console.log("Comida pedida");
    callback("hamburguesa");
}

function prepararComida(comida, callback) {
    console.log("Preparando", comida);
    callback("comida lista");
}

function entregarComida(estado, callback) {
    console.log("Entregando:", estado);
    callback("entregado");
}

function pagarComida(pago, callback) {
    console.log("Pago:", pago);
    callback("pagado");
}

pedirComida((comida) => {

    prepararComida(comida, (estado) => {

        entregarComida(estado, (resultadoEntrega) => {
            console.log("Pedido", resultadoEntrega);

            pagarComida(resultadoEntrega, () => {
                console.log("Entrega Finalizada")
            });
        });
    });
});

