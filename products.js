const API_URL = "https://dummyjson.com/products";
const productContainer = document.getElementById("productContainer");
const searchInput = document.getElementById("searchInput");

let allProducts = []; // Will store all products

async function fetchProducts() {
    try {
        productContainer.innerHTML = "<p>Loading products...</p>"; // show loading

        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Network response was not ok");

        const data = await response.json();
        allProducts = data.products;

        displayProducts(allProducts); // show products after fetch

    } catch (error) {
        console.error("Error fetching products:", error);
        productContainer.innerHTML = "<p>Failed to load products.</p>";
    }
}


// Function to display products
function displayProducts(products) {
    productContainer.innerHTML = "";

    if (products.length === 0) {
        productContainer.innerHTML = "<p>No products found.</p>";
        return;
    }

    products.forEach(product => {
        const card = document.createElement("div");
        card.classList.add("product-card");
        card.innerHTML = `
            <img src="${product.thumbnail}" alt="${product.title}" />
            <h2>${product.title}</h2>
            <p>Price: $${product.price}</p>
            <p>Rating: ${product.rating}</p>
        `;
        productContainer.appendChild(card);
    });
}


// Listen for search input
searchInput.addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase();

    // Filter products by title
    const filteredProducts = allProducts.filter(product =>
        product.title.toLowerCase().includes(searchTerm)
    );

    displayProducts(filteredProducts);
});

fetchProducts();
