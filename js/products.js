const products = [
    {
        id: 1,
        name: 'Grilled Salmon',
        price: 24.99,
        category: 'main',
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
        description: 'Fresh Atlantic salmon grilled to perfection, served with seasonal vegetables.'
    },
    {
        id: 2,
        name: 'Margherita Pizza',
        price: 18.99,
        category: 'main',
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
        description: 'Classic Italian pizza with fresh mozzarella, basil, and tomato sauce.'
    },
    {
        id: 3,
        name: 'Caesar Salad',
        price: 12.99,
        category: 'appetizer',
        image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400',
        description: 'Crisp romaine lettuce with parmesan cheese, croutons, and our signature dressing.'
    },
    {
        id: 6,
        name: 'Chocolate Lava Cake',
        price: 8.99,
        category: 'dessert',
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400',
        description: 'Warm chocolate cake with a molten center, served with vanilla ice cream.'
    },
    {
        id: 7,
        name: 'Tiramisu',
        price: 7.99,
        category: 'dessert',
        image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400',
        description: 'Classic Italian dessert with coffee-soaked ladyfingers and mascarpone cream.'
    },
    {
        id: 8,
        name: 'Beef Steak',
        price: 29.99,
        category: 'main',
        image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400',
        description: 'Premium ribeye steak cooked to your preference, served with roasted potatoes.'
    },
    {
        id: 9,
        name: 'Mozzarella Sticks',
        price: 8.99,
        category: 'appetizer',
        image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400',
        description: 'Crispy fried mozzarella served with marinara sauce.'
    },
    {
        id: 10,
        name: 'Fresh Orange Juice',
        price: 4.99,
        category: 'drink',
        image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400',
        description: 'Freshly squeezed orange juice, served chilled.'
    },
    {
        id: 11,
        name: 'Iced Coffee',
        price: 5.99,
        category: 'drink',
        image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400',
        description: 'Cold brew coffee served over ice with your choice of milk.'
    },
    {
        id: 12,
        name: 'Cheesecake',
        price: 9.99,
        category: 'dessert',
        image: 'https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=400',
        description: 'Creamy New York style cheesecake with berry compote.'
    }
];

let filteredProducts = products;

document.addEventListener('DOMContentLoaded', function() {
    displayProducts(products);
    document.querySelectorAll('.filter-btn').forEach(button => {
        button.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            const filter = this.getAttribute('data-filter');
            if (filter === 'all') {
                filteredProducts = products;
            } else {
                filteredProducts = products.filter(product => product.category === filter);
            }
            
            displayProducts(filteredProducts);
        });
    });
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            filteredProducts = products.filter(product => 
                product.name.toLowerCase().includes(searchTerm) ||
                product.description.toLowerCase().includes(searchTerm)
            );
            displayProducts(filteredProducts);
        });
    }
});

function displayProducts(productsToShow) {
    const container = document.getElementById('productsContainer');
    
    if (productsToShow.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="fas fa-search fa-4x text-muted mb-3"></i>
                <h4 class="text-muted">No products found</h4>
                <p class="text-muted">Try adjusting your search or filter</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = productsToShow.map(product => `
        <div class="col-md-6 col-lg-4 product-card fade-in">
            <div class="card h-100 shadow-sm">
                <img src="${product.image}" class="card-img-top" alt="${product.name}" onerror="this.src='https://via.placeholder.com/400x250?text=${encodeURIComponent(product.name)}'">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text flex-grow-1">${product.description}</p>
                    <p class="text-primary fw-bold fs-4">$${product.price.toFixed(2)}</p>
                    <button class="btn btn-primary add-to-cart" 
                            data-name="${product.name}" 
                            data-price="${product.price}"
                            data-image="${product.image}">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const name = this.getAttribute('data-name');
            const price = parseFloat(this.getAttribute('data-price'));
            const image = this.getAttribute('data-image');
            addToCart(name, price, image);
        });
    });
}

