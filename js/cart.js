async function loadCart() {
    try {
        const response = await fetch("https://restaurant.stepprojects.ge/api/Baskets/GetAll");
        const data = await response.json();

        renderCart(data);
    }catch(error) {
        console.error(error);
    }
}

loadCart();

function renderCart(cart) {
    const tbody = document.getElementById("cart");
    const totalEl = document.getElementById("total");

    tbody.innerHTML = "";
    let total = 0;

    cart.forEach(function(item) {
        const tr = document.createElement("tr");
        const product = item.product;

        const tdProduct = document.createElement("td");

        const wrapper = document.createElement("div");
        wrapper.style.display = "flex";
        wrapper.style.alignItems = "center";
        wrapper.style.gap = "10px";

        const removeBtn = document.createElement("span");
        removeBtn.textContent = "❌";
        removeBtn.style.cursor = "pointer";
        removeBtn.style.color = "red";
        removeBtn.style.fontSize = "18px";
        removeBtn.onclick = function() {
            remove(product.id);
        };

        const img = document.createElement("img");
        img.src = product.image;
        img.width = 60;
        img.style.borderRadius = "50%";

        const name = document.createElement("span");
        name.textContent = product.name;

        wrapper.appendChild(removeBtn);
        wrapper.appendChild(img);
        wrapper.appendChild(name);
        tdProduct.appendChild(wrapper);

        const tdQty = document.createElement("td");

        const minusBtn = document.createElement("button");
        minusBtn.textContent = "➖";
        minusBtn.style.background = "red";
        minusBtn.onclick = function() {
            decrease(product.id, product.price, item.quantity);
        };

        const qty = document.createElement("span");
        qty.textContent = item.quantity;
        qty.style.margin = "10px";

        const plusBtn = document.createElement("button");
        plusBtn.textContent = "➕";
        plusBtn.style.background = "green";
        plusBtn.onclick = function() {
            increase(product.id, product.price, item.quantity);
        };

        tdQty.appendChild(minusBtn);
        tdQty.appendChild(qty);
        tdQty.appendChild(plusBtn);

        const tdPrice = document.createElement("td");
        tdPrice.textContent = "$ " + product.price;

        const tdTotal = document.createElement("td");
        const itemTotal = product.price * item.quantity;
        tdTotal.textContent = "$ " + itemTotal;

        total += itemTotal;
        
        tr.appendChild(tdProduct);
        tr.appendChild(tdQty);
        tr.appendChild(tdPrice);
        tr.appendChild(tdTotal);

        tbody.appendChild(tr);
    });

    totalEl.textContent = "Total: $ " + total;
}

// გაზრდა
async function increase(productId, price, quantity) {
    try {
        const response = await fetch("https://restaurant.stepprojects.ge/api/Baskets/UpdateBasket", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "quantity": Number(quantity + 1),
                "price": price,
                "productId": productId
            })
        });
       
        const data = await response.json();
        console.log(data);

        loadCart();

    }catch(error) {
        console.error(error);
    }
}

// შემცირება
async function decrease(productId, price, quantity) {
    try {
        const response = await fetch("https://restaurant.stepprojects.ge/api/Baskets/UpdateBasket", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "quantity": Number(quantity - 1),
                "price": price,
                "productId": productId
            })
        });

        const data = await response.json();
        console.log(data);

        loadCart();

    }catch(error) {
        console.error(error);
    }
}

function remove(productId) {
    fetch("https://restaurant.stepprojects.ge/api/Baskets/DeleteProduct/" + productId, {
        method: "DELETE"
    }).then(function(response) {
        return response.json();
    }).then(function(data) {
        Swal.fire({
            text: "წაიშალა",
            icon: "success"
        });
        loadCart();
    }).catch(function(error) {
        Swal.fire({
            text: "ვერ წაიშალა",
            icon: "error"
        });
    });
}