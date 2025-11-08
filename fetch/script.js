// setTimeout(ação(função), tempo);
// ação(função) -> O que vai acontecer
// tempo -> é o tempo que vai demorar acontecer

function aleatorio(min, max) {
    min *= 1000;
    max *= 1000;
    return Math.floor(Math.random() * (max - min) + min);                 
}




// Promessa de pedir a pizza
function comerPizza(msg, aleatorio) {
    setTimeout(() => {
        console.log(msg)},
        aleatorio
    );
}

comerPizza('Ligou para a pizzaria', aleatorio(1, 3));
comerPizza('Realizou o pedido', aleatorio(1, 5));
// ... fazerTarefa('Vendo netflix')
// ... fazerTarefa('bebendo agua')
comerPizza('A pizza chegou', aleatorio(1));

// comerPizza('Ligou para a pizzaria', 1000), function() { 
//     comerPizza('Realizou o pedido', 3000), function() {
//         comerPizza('A pizza chegou', 5000)
//     }
//  }




