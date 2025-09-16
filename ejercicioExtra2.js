// Calcula el total de ventas de productos seleccionados 
// Supón que tienes una lista de productos con sus precios en formato de 
// objeto: 
// const products = [ 
// { name: 'Laptop', price: 1000 }, 
// { name: 'Mouse', price: 25 }, 
// { name: 'Teclado', price: 50 }, 
// { name: 'Monitor', price: 200 }, 
// { name: 'Audífonos', price: 75 } 
// ]; 
// Queremos: 
// o Seleccionar los productos cuyo precio sea mayor o igual a 50. 
// o Obtener solo los nombres de esos productos. 
// o Calcular el precio total sumando los precios de los productos 
// seleccionados. 
// o Imprime el total y los nombres de los productos seleccionados en la 
// consola. 

const products = [ 
{ name: 'Laptop', price: 1000 }, 
{ name: 'Mouse', price: 25 }, 
{ name: 'Teclado', price: 50 }, 
{ name: 'Monitor', price: 200 }, 
{ name: 'Audífonos', price: 75 } 
];

let productosFiltrados = products.filter(product => product.price >= 50) //1
console.log(productosFiltrados)

console.log(productosFiltrados.map(producto => producto.name))//2

let precioTotal = productosFiltrados.map(producto => producto.price)//3
console.log(precioTotal)
const sumaTotal = precioTotal.reduce(function(acum,precio){
    return acum + precio
})
console.log(sumaTotal)
