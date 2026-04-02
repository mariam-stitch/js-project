let currentCategory = null;

fetch("https://restaurant.stepprojects.ge/api/Categories/GetAll").then(function(response) {
    return response.json();
}).then(function(data) {
    const categories = document.getElementById("categories");
    categories.textContent = "";

    const allBtn = document.createElement("span");
    allBtn.textContent = "All";

    allBtn.onclick = function() {
        currentCategory = null;
        activeCategory(allBtn);
        renderProducts();
    };
    
    categories.appendChild(allBtn);

    data.forEach(function(item) {
        const span = document.createElement("span");
        span.textContent = item.name;

        span.onclick = function() {
            currentCategory = item.id;
            activeCategory(span);
            renderProducts();
        };

        categories.appendChild(span);
    });

    activeCategory(allBtn);
});

let allProducts = [];

fetch("https://restaurant.stepprojects.ge/api/Products/GetAll").then(function(response) {
    return response.json();
}).then(function(product) {
    allProducts = product;
    renderProducts();
});

async function renderProducts() {
    let product = [...allProducts];

    const nut = document.getElementById("nuts").checked;
    const veg = document.getElementById("veg").checked;
    const spice = document.getElementById("spice").value;

    if (currentCategory) {
        product = product.filter(p => p.categoryId == currentCategory);
    }

    if (nut) {
        product = product.filter(p => !p.nuts);
    }

    if (veg) {
        product = product.filter(p => p.vegeterian);
    }

    if (spice > 0) {
        product = product.filter(p => p.spiciness == spice);
    }

    console.log(product);
    
    const productDiv = document.getElementById("products");
    productDiv.innerHTML = "";

    product.forEach(function(item) {
        const col = document.createElement("div");
        col.className = "col-md-2 col-12";
        col.style.marginBottom = "20px";

        const card = document.createElement("div");
        card.className = "card h-100";

        const img = document.createElement("img");
        img.className = "w-100";
        img.src = item.image;
        img.style.height = "200px";
        img.style.objectFit = "cover";

        const body = document.createElement("div");
        body.className = "card-body";

        const title = document.createElement("h5");
        title.textContent = item.name;

        const spice = document.createElement("p");
        spice.textContent = "🌶️ " + "Spiciness: " + item.spiciness;

        const nuts = document.createElement("p");
        nuts.textContent = item.nuts ? "Contains Nuts" : "No Nuts";

        const vegs = document.createElement("p");
        vegs.textContent = item.vegeterian ? "Vegetarian" : "";

        const footer = document.createElement("div");
        footer.className = "card-footer";

        const price = document.createElement("p");
        price.textContent = "$" + item.price;

        const btn = document.createElement("button");
        btn.textContent = "Add Cart";
        btn.className = "btn btn-success";

        btn.onclick = () => {
            addCart(item);
        };
    
        card.appendChild(img);
        card.appendChild(body);
        card.appendChild(footer);

        body.appendChild(title);
        body.appendChild(spice);
        body.appendChild(nuts);
        body.appendChild(vegs)

        footer.appendChild(price);
        footer.appendChild(btn);

        col.appendChild(card);
        productDiv.appendChild(col);
    });
}

function activeCategory(selected) {
    var span = document.querySelectorAll("#categories span");

    span.forEach(function(span) {
        span.classList.remove("active-category");
    });

    selected.classList.add("active-category");
}

document.getElementById("filter").onclick = renderProducts;

document.getElementById("reset").onclick = function() {
    document.getElementById("veg").checked = false;
    document.getElementById("nuts").checked = false;
    document.getElementById("spice").value = 0;

    renderProducts();
};

async function addCart(product) {
    try {
        const response = await fetch("https://restaurant.stepprojects.ge/api/Baskets/AddToBasket", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "quantity": 1,
                "price" : product.id,
                "productId": product.id
            })
        }).then(function(response) {
            return response.json();
        }).then(function(data) {
            Swal.fire({
                text : "დაემატა პროდუქტი",
                icon : "success"
            });
        }).catch(function(error) {
            Swal.fire({
                text : "არ დაემატა პროდუქტი",
                icon : "error"
            })
        })
    }catch(error) {
        console.error(error);
    }
}