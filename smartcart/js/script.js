const products = [
    {
        id:1,
        name:"Running Shoes",
        price:1999,
        image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id:2,
        name:"Smart Watch",
        price:2999,
        image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id:3,
        name:"Headphones",
        price:1499,
        image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id:4,
        name:"Laptop Bag",
        price:999,
        image:"https://images.unsplash.com/photo-1542296332-2e4473faf563?w=500"
    },
    {
        id:5,
        name:"Mobile Phone",
        price:15999,
        image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
    },
    {
        id:6,
        name:"Bluetooth Speaker",
        price:2499,
        image:"https://images.unsplash.com/photo-1589003077984-894e133dabab?w=500"
    }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productContainer = document.getElementById("product-container");

if(productContainer){

    displayProducts(products);

    document.getElementById("search").addEventListener("keyup", function(){

        const value = this.value.toLowerCase();

        const filtered = products.filter(product =>
            product.name.toLowerCase().includes(value)
        );

        displayProducts(filtered);
    });
}

function displayProducts(items){

    productContainer.innerHTML = "";

    items.forEach(product => {

        productContainer.innerHTML += `
        <div class="card">
            <img src="${product.image}">
            <h3>${product.name}</h3>
            <p>₹ ${product.price}</p>
            <button onclick="addToCart(${product.id})">Add To Cart</button>
        </div>
        `;
    });
}

function addToCart(id){

    const item = products.find(product => product.id === id);

    cart.push(item);

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert("Product Added To Cart");
}

function updateCartCount(){

    const cartCount = document.getElementById("cart-count");

    if(cartCount){
        cartCount.innerText = cart.length;
    }
}

updateCartCount();

const cartContainer = document.getElementById("cart-container");

if(cartContainer){

    displayCart();
}

function displayCart(){

    cartContainer.innerHTML = "";

    let total = 0;

    cart.forEach((item,index) => {

        total += item.price;

        cartContainer.innerHTML += `
        <div class="cart-item">

            <img src="${item.image}">

            <div>
                <h2>${item.name}</h2>
                <p>₹ ${item.price}</p>
            </div>

            <button onclick="removeItem(${index})">Remove</button>

        </div>
        `;
    });

    document.getElementById("total").innerText = total;
}

function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

    updateCartCount();
}
