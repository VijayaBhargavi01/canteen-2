let menu = JSON.parse(localStorage.getItem("menu")) || [

{
name:"Burger",
price:80,
image:"https://images.unsplash.com/photo-1550547660-d9450f859349"
},

{
name:"Pizza",
price:120,
image:"https://images.unsplash.com/photo-1548365328-9f547fb0953c"
},

{
name:"Sandwich",
price:60,
image:"https://images.unsplash.com/photo-1528735602780-2552fd46c7af"
},

{
name:"Coffee",
price:40,
image:"https://images.unsplash.com/photo-1509042239860-f550ce710b93"
},

{
name:"Dosa",
price:50,
image:"https://images.unsplash.com/photo-1668236543090-82eba5ee5976"
}

]

localStorage.setItem("menu", JSON.stringify(menu))

let cart = JSON.parse(localStorage.getItem("cart")) || []

let orders = JSON.parse(localStorage.getItem("orders")) || []

function loadMenu(){

const container = document.getElementById("menuContainer")

if(!container) return

container.innerHTML=""

menu.forEach((item,index)=>{

container.innerHTML+=`

<div class="card">

<img src="${item.image}">

<h3>${item.name}</h3>

<p>₹${item.price}</p>

<button onclick="addToCart(${index})">Add to Cart</button>

</div>

`

})

}

function addToCart(index){

cart.push(menu[index])

localStorage.setItem("cart",JSON.stringify(cart))

alert("Added to cart")

}

function loadCart(){

const container=document.getElementById("cartItems")

if(!container) return

let total=0

container.innerHTML=""

cart.forEach(item=>{

container.innerHTML+=`<p>${item.name} - ₹${item.price}</p>`

total+=item.price

})

document.getElementById("total").innerText="Total: ₹"+total

}

function placeOrder(){

if(cart.length===0){

alert("Cart empty")

return

}

orders.push({

items:cart,

status:"Preparing",

time:new Date().toLocaleTimeString()

})

localStorage.setItem("orders",JSON.stringify(orders))

cart=[]

localStorage.setItem("cart",JSON.stringify(cart))

alert("Order placed!")

}

function loadOrders(){

const container=document.getElementById("ordersContainer")

if(!container) return

container.innerHTML=""

orders.forEach(order=>{

container.innerHTML+=`

<div class="card">

<h3>Order</h3>

<p>Status: ${order.status}</p>

<p>Time: ${order.time}</p>

</div>

`

})

}

function addItem(){

const name=document.getElementById("name").value

const price=document.getElementById("price").value

const image=document.getElementById("image").value

menu.push({name,price,image})

localStorage.setItem("menu",JSON.stringify(menu))

alert("Item added")

}

loadMenu()
loadCart()
loadOrders()