let cartCount = 0;
let total = 0;

function addToCart(name, price){

    cartCount++;

    document.getElementById("cartCount").innerText = cartCount;

    total += price;

    document.getElementById("total").innerText =
    total.toLocaleString();

    let li = document.createElement("li");

    li.innerText = `${name} - ₹${price.toLocaleString()}`;

    document.getElementById("cartItems").appendChild(li);
}

function searchProducts(){

    let input =
    document.getElementById("search")
    .value.toLowerCase();

    let products =
    document.querySelectorAll(".product");

    products.forEach(product => {

        let name =
        product.querySelector("h3")
        .innerText.toLowerCase();

        if(name.includes(input)){
            product.style.display = "block";
        }
        else{
            product.style.display = "none";
        }

    });
}