// Base de datos de productos - 30 perfumes

const products = [
    // MUJER
    { id: 1, name: "Chanel No. 5 EDP 100ml", category: "mujer", description: "Icónico perfume floral", price: 450.00, image: "images/perfume-1.jpg", stock: 15, sku: "PER001" },
    { id: 2, name: "Dior J'adore EDP 100ml", category: "mujer", description: "Fragancia floral sofisticada", price: 420.00, image: "images/perfume-2.jpg", stock: 12, sku: "PER002" },
    { id: 3, name: "Lancôme La Vie Est Belle 75ml", category: "mujer", description: "Perfume gourmand irresistible", price: 380.00, image: "images/perfume-3.png    ", stock: 20, sku: "PER003" },
    { id: 4, name: "Gucci Bloom EDP 100ml", category: "mujer", description: "Fragancia floral moderna", price: 390.00, image: "images/perfume-4.jpg", stock: 18, sku: "PER004" },
    { id: 5, name: "Yves Saint Laurent Black Opium 90ml", category: "mujer", description: "Perfume oriental adictivo", price: 410.00, image: "images/perfume-5.jpg", stock: 10, sku: "PER005" },
    { id: 6, name: "Marc Jacobs Daisy 100ml", category: "mujer", description: "Fresco y juvenil", price: 350.00, image: "images/perfume-6.jpg", stock: 22, sku: "PER006" },
    { id: 7, name: "Carolina Herrera Good Girl 80ml", category: "mujer", description: "Dulce y seductor", price: 430.00, image: "images/perfume-7.jpg", stock: 8, sku: "PER007" },
    { id: 8, name: "Paco Rabanne Lady Million 80ml", category: "mujer", description: "Floral amaderado", price: 370.00, image: "images/perfume-8.jpg", stock: 16, sku: "PER008" },

    // HOMBRE
    { id: 9, name: "Dior Sauvage EDT 100ml", category: "hombre", description: "Fragancia masculina intensa", price: 440.00, image: "images/perfume-9.jpg", stock: 25, sku: "PER009" },
    { id: 10, name: "Armani Code 75ml", category: "hombre", description: "Elegancia oriental", price: 360.00, image: "images/perfume-10.jpg", stock: 20, sku: "PER010" },
    { id: 11, name: "Paco Rabanne 1 Million 100ml", category: "hombre", description: "Dulce y especiado", price: 380.00, image: "images/perfume-11.jpg", stock: 18, sku: "PER011" },
    { id: 12, name: "Hugo Boss Bottled 100ml", category: "hombre", description: "Clásico amaderado", price: 340.00, image: "images/perfume-12.jpg", stock: 22, sku: "PER012" },
    { id: 13, name: "Versace Eros 100ml", category: "hombre", description: "Fresco y viril", price: 400.00, image: "images/perfume-13.jpg", stock: 14, sku: "PER013" },
    { id: 14, name: "Acqua di Giò 100ml", category: "hombre", description: "Acuático y fresco", price: 420.00, image: "images/perfume-14.jpg", stock: 12, sku: "PER014" },
    { id: 15, name: "Jean Paul Gaultier Le Male 125ml", category: "hombre", description: "Oriental lavanda", price: 390.00, image: "images/perfume-15.jpg", stock: 16, sku: "PER015" },
    { id: 16, name: "Bleu de Chanel 100ml", category: "hombre", description: "Amaderado aromático", price: 480.00, image: "images/perfume-16.jpg", stock: 10, sku: "PER016" },

    // UNISEX
    { id: 17, name: "Calvin Klein CK One 200ml", category: "unisex", description: "Fresco cítrico unisex", price: 280.00, image: "images/perfume-17.jpg", stock: 30, sku: "PER017" },
    { id: 18, name: "Tom Ford Black Orchid 100ml", category: "unisex", description: "Oriental lujoso", price: 550.00, image: "images/perfume-18.jpg", stock: 8, sku: "PER018" },
    { id: 19, name: "Dolce & Gabbana Light Blue 100ml", category: "unisex", description: "Mediterráneo fresco", price: 380.00, image: "images/perfume-19.jpg", stock: 20, sku: "PER019" },
    { id: 20, name: "Issey Miyake L'Eau d'Issey 100ml", category: "unisex", description: "Acuático floral", price: 350.00, image: "images/perfume-20.jpg", stock: 18, sku: "PER020" },
    { id: 21, name: "Hermès Terre d'Hermès 100ml", category: "unisex", description: "Amaderado mineral", price: 490.00, image: "images/perfume-21.jpg", stock: 12, sku: "PER021" },

    // SETS DE REGALO
    { id: 22, name: "Set Dior Trio Femenino", category: "sets", description: "3 miniaturas exclusivas", price: 320.00, image: "images/perfume-22.jpg", stock: 15, sku: "SET001" },
    { id: 23, name: "Set Chanel Clásicos", category: "sets", description: "Set de lujo Chanel", price: 480.00, image: "images/perfume-23.jpg", stock: 8, sku: "SET002" },
    { id: 24, name: "Set Para Hombre Premium", category: "sets", description: "4 fragancias masculinas", price: 390.00, image: "images/perfume-24.jpg", stock: 12, sku: "SET003" },
    { id: 25, name: "Set Romántico Pareja", category: "sets", description: "Para él y para ella", price: 520.00, image: "images/perfume-25.jpg", stock: 10, sku: "SET004" },
    { id: 26, name: "Set Discovery Women", category: "sets", description: "6 miniaturas mujer", price: 280.00, image: "images/perfume-26.jpg", stock: 20, sku: "SET005" },
    { id: 27, name: "Set Discovery Men", category: "sets", description: "6 miniaturas hombre", price: 280.00, image: "images/perfume-27.jpg", stock: 20, sku: "SET006" },
    { id: 28, name: "Set Luxury Collection", category: "sets", description: "5 perfumes premium", price: 680.00, image: "images/perfume-28.jpg", stock: 6, sku: "SET007" },
    { id: 29, name: "Set Travel Size", category: "sets", description: "Perfecto para viajes", price: 220.00, image: "images/perfume-29.jpg", stock: 25, sku: "SET008" },
    { id: 30, name: "Set Edición Especial", category: "sets", description: "Set de edición limitada", price: 750.00, image: "images/perfume-30.jpg", stock: 5, sku: "SET009" }
];

let filteredProducts = [...products];

// Inicializar
document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('cat');
    
    if (category && category !== 'all') {
        document.getElementById('categoryFilter').value = category;
    }
    
    applyFilters();
});

// Aplicar filtros
function applyFilters() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const sortBy = document.getElementById('sortFilter').value;
    
    // Filtrar
    filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
                            product.description.toLowerCase().includes(searchTerm) ||
                            product.sku.toLowerCase().includes(searchTerm);
        const matchesCategory = category === 'all' || product.category === category;
        
        return matchesSearch && matchesCategory;
    });
    
    // Ordenar
    switch(sortBy) {
        case 'price-asc':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        default:
            filteredProducts.sort((a, b) => a.id - b.id);
    }
    
    displayProducts();
}

// Limpiar filtros
function clearFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('categoryFilter').value = 'all';
    document.getElementById('sortFilter').value = 'default';
    applyFilters();
}

// Mostrar productos
function displayProducts() {
    const grid = document.getElementById('productsGrid');
    const noResults = document.getElementById('noResults');
    
    grid.innerHTML = '';
    
    if (filteredProducts.length === 0) {
        noResults.style.display = 'block';
        return;
    }
    
    noResults.style.display = 'none';
    
    filteredProducts.forEach(product => {
        const card = createProductCard(product);
        grid.appendChild(card);
    });
}

// Crear tarjeta de producto
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const categoryNames = {
        mujer: 'Mujer',
        hombre: 'Hombre',
        unisex: 'Unisex',
        sets: 'Set de Regalo'
    };
    
    const stockStatus = product.stock > 10
        ? `<span class="product-stock available"><i class="fas fa-check-circle"></i> Disponible</span>`
        : product.stock > 0
        ? `<span class="product-stock low"><i class="fas fa-exclamation-circle"></i> Pocas unidades</span>`
        : `<span class="product-stock out"><i class="fas fa-times-circle"></i> Agotado</span>`;
    
    const badge = product.id <= 5 
        ? `<span class="product-badge new">Nuevo</span>`
        : product.id > 25
        ? `<span class="product-badge sale">Oferta</span>`
        : `<span class="product-badge">Popular</span>`;
    
    card.innerHTML = `
        <div class="product-image">
            ${badge}
            <img src="${product.image}" alt="${product.name}" 
                 onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 300%22%3E%3Crect fill=%22%23FFE5F0%22 width=%22200%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22 font-family=%22Arial%22 font-size=%2260%22 fill=%22%23FF69B4%22%3E%F0%9F%8C%B8%3C/text%3E%3C/svg%3E';">
        </div>
        <div class="product-info">
            <div class="product-category">${categoryNames[product.category]}</div>
            <div class="product-name">${product.name}</div>
            <div class="product-description">${product.description}</div>
            <div class="product-footer">
                <div class="product-price">
                    <span class="price-currency">Bs.</span> ${product.price.toFixed(2)}
                </div>
                ${stockStatus}
            </div>
            <button class="btn-add-product" onclick="addProductToCart(${product.id})" ${product.stock === 0 ? 'disabled' : ''}>
                <i class="fas fa-shopping-bag"></i>
                ${product.stock === 0 ? 'Agotado' : 'Agregar al carrito'}
            </button>
        </div>
    `;
    
    return card;
}

// Agregar producto al carrito
function addProductToCart(productId) {
    const product = products.find(p => p.id === productId);
    
    if (!product || product.stock === 0) {
        showNotification('Producto no disponible', 'error');
        return;
    }
    
    addToCart(product);
}

// Toggle filtros (móvil)
function toggleFilters() {
    const categoryFilter = document.getElementById('categoryFilter');
    categoryFilter.focus();
    categoryFilter.click();
}