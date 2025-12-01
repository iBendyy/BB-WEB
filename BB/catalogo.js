var listaProductos = [
    {"nombre":"Cubana (Plateada)", "precio": 100000},
    {"nombre":"Cadena Calaveras", "precio": 120000},
    {"nombre":"Cubana (Dorada)", "precio": 100000},
    {"nombre":"Cadena Cruces", "precio": 900000},
    {"nombre":"Cadena Huesos", "precio": 700000},
    {"nombre":"Cadena Trenzada (Plata)", "precio": 10000},
    {"nombre":"Cadena Trenzada (Dorada)", "precio": 10000},
    {"nombre":"Rosario", "precio": 800000},
    {"nombre":"Tennis (Plateada)", "precio": 500000},
    {"nombre":"Tennis (Dorada)", "precio": 500000},
    {"nombre":"Anillo Angel", "precio": 5000},
    {"nombre":"Anillo Cruz", "precio": 8000},
    {"nombre":"Anillo Cubano", "precio": 5000},
    {"nombre":"Anillo Tennis", "precio": 5000},
    {"nombre":"Anillo Corazon", "precio": 15000},
    {"nombre":"Anillo Lengua", "precio": 15000},
    {"nombre":"Pulsera Hueso", "precio": 150000},
    {"nombre":"Pulsera Cruces", "precio": 15000},
    {"nombre":"Pulsera Tennis", "precio": 150000},
    {"nombre":"Pulsera Cubana", "precio": 200000},
    {"nombre":"Pulsera Rosas", "precio": 150000},
    {"nombre":"Dije Ala/Maldita", "precio": 15000},
    {"nombre":"Dije Bat", "precio": 150000},
    {"nombre":"Dije Jesus Piece", "precio": 900000},
    {"nombre":"Dije Jesus Piece (Evil)", "precio": 1000000},
    {"nombre":"Dije Ken Carson", "precio": 250000},
    {"nombre":"Dije Key", "precio": 150000},
    {"nombre":"Dije Rose", "precio": 150000},
    {"nombre":"Dije Snakull", "precio": 150000},
    {"nombre":"Dije Cross", "precio": 150000},
    {"nombre":"Dije Tennis Cross", "precio": 150000},
    {"nombre":"Dije YVL", "precio": 250000},
]

var listaCarrito = JSON.parse(localStorage.getItem("lista")) || []

function agregarAlCarrito(numero){
    if (numero == 1){
        listaCarrito.push(listaProductos[numero - 1])
    }else if (numero == 2){
        listaCarrito.push(listaProductos[numero - 1])
    }else if (numero == 3){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 4){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 5){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 4){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 6){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 7){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 8){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 9){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 10){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 11){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 12){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 13){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 14){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 15){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 16){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 17){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 18){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 19){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 20){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 21){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 22){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 23){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 24){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 25){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 26){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 27){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 28){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 29){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 30){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 31){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 32){
        listaCarrito.push(listaProductos[numero - 1])
    }
    localStorage.clear();
    localStorage.setItem("lista", JSON.stringify(listaCarrito));
    
}