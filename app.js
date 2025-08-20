const iceCream = [
  { name: "Cookie Dough", price: 1.25, quantity: 0, type: "scoop" },
  { name: "Vanilla", price: 1, quantity: 0, type: "scoop" },
  { name: "Strawberry", price: 1.25, quantity: 0, type: "scoop" },
  { name: "Sprinkles", price: 0.25, quantity: 0, type: "topping" },
  { name: "Chocolate Chips", price: 0.25, quantity: 0, type: "topping" },
  { name: "Cookie Chunks", price: 0.5, quantity: 0, type: "topping" },
];

// function orderVanilla(Vanilla) {
//     console.log('ordering vanilla')
//     let flavor = iceCream[1]
//     flavor.quantity += 1
//     console.log('Vanilla added')
//     console.log(iceCream[1].quantity)
// }

function orderItem(itemName) {
    for(let i = 0; i < iceCream.length; i += 1){
        let itemNameFlavor = iceCream[i];
        console.log(iceCream[i])
        if (itemNameFlavor.name == itemName){
            itemNameFlavor.quantity += 1
            console.log('This Flavor has been added', itemNameFlavor)
    }
    }
        
}

function totalOrder(){
    let total = 0;
    for (let i = 0; i < iceCream.length; i += 1)
        total = orderItem() * iceCream.quantity
}