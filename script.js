// Задание 1

function extractNumbers(str) {
    let numbers = str.match(/\d+/g);

    if (numbers === null) {
        return [];
    }

    return numbers.map(Number);
}

console.log(extractNumbers("a1fg5hj6"));


// Задание 2

function fibonacci(a = 0, b = 1) {
    if (a > 144) {
        return;
    }

    console.log(a);

    setTimeout(() => {
        fibonacci(b, a + b);
    }, 1000);
}

fibonacci();


// Задание 3

async function getProducts() {
    try {
        let response = await fetch("https://fakestoreapi.com/products");

        if (!response.ok) {
            throw new Error("Ошибка запроса");
        }

        let data = await response.json();

        data.forEach(product => {
            console.log(product.title);
        });

    } catch (error) {
        console.log(error);
    }
}

getProducts();


// Задание 4

let colors = document.querySelector("#colors");

colors.addEventListener("click", event => {
    if (event.target.tagName === "BUTTON") {
        document.body.style.backgroundColor = event.target.textContent;
    }
});


// Задание 5

let openMenu = document.querySelector("#openMenu");
let menu = document.querySelector("#menu");
let items = document.querySelectorAll("#menu li");

openMenu.addEventListener("click", () => {
    menu.classList.toggle("hidden");
});

items.forEach(item => {
    item.addEventListener("click", () => {

        items.forEach(el => {
            el.classList.remove("active");
        });

        item.classList.add("active");
    });
});


// Задание 6

let counter = document.querySelector("#counter");
let count = 0;

let timer = setInterval(() => {
    count++;
    counter.textContent = count;

    if (count === 100) {
        clearInterval(timer);
    }
}, 1);


// Задание 7

async function showProducts() {
    try {
        let response = await fetch("./products.json");

        if (!response.ok) {
            throw new Error("Ошибка загрузки JSON");
        }

        let products = await response.json();

        let available = products.filter(product => {
            return product.inStock === true;
        });

        let container = document.querySelector("#products");

        available.forEach(product => {
            container.innerHTML += `
                <div class="card">
                    <h3>${product.name}</h3>
                    <p>Цена: ${product.price} сом</p>
                </div>
            `;
        });

    } catch (error) {
        console.log(error);
    }
}

showProducts();


// Задание 8

let load = document.querySelector("#load");
let search = document.querySelector("#search");
let result = document.querySelector("#result");

let allProducts = [];

function renderProducts(products) {
    result.innerHTML = "";

    products.forEach(product => {
        result.innerHTML += `
            <div class="card">
                <h3>${product.title}</h3>
                <p>Цена: $${product.price}</p>
                <p>Рейтинг: ${product.rating.rate}</p>
            </div>
        `;
    });
}

load.addEventListener("click", async () => {
    try {
        let response = await fetch("https://fakestoreapi.com/products");

        if (!response.ok) {
            throw new Error("Ошибка запроса");
        }

        allProducts = await response.json();

        filterProducts();

    } catch (error) {
        result.textContent = "Ошибка загрузки";
        console.log(error);
    }
});

function filterProducts() {
    let text = search.value.toLowerCase();

    let filtered = allProducts.filter(product => {
        return product.title.toLowerCase().includes(text);
    });

    renderProducts(filtered);
}

search.addEventListener("input", filterProducts);