document.addEventListener('DOMContentLoaded', function() {
    displayCart();
        const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            
            const isLoggedIn = sessionStorage.getItem('isLoggedIn') || localStorage.getItem('rememberMe');
            
            if (!isLoggedIn) {
                if (confirm('You need to login to checkout. Would you like to go to the login page?')) {
                    window.location.href = 'login.html';
                }
                return;
            }
            
            alert('Thank you for your order! Your food will be ready soon.');
            cart = [];
            saveCart();
            updateCartCount();
            displayCart();
        });
    }
});

function displayCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const checkoutBtn = document.getElementById('checkoutBtn');
        cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
        if (emptyCart) emptyCart.style.display = 'flex';
        if (checkoutBtn) checkoutBtn.disabled = true;
        cartItemsContainer.innerHTML = '';
        cartItemsContainer.appendChild(emptyCart);
        updateTotals();
        return;
    }
    
    if (emptyCart) emptyCart.style.display = 'none';
    if (checkoutBtn) checkoutBtn.disabled = false;
    
    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item d-flex flex-column flex-md-row align-items-center justify-content-between">
            <div class="d-flex align-items-center mb-3 mb-md-0">
                <img src="${item.image || 'https://via.placeholder.com/100?text=Food'}" 
                     alt="${item.name}" 
                     class="cart-item-image me-3"
                     onerror="this.src='https://via.placeholder.com/100?text=Food'">
                <div>
                    <h5 class="mb-1">${item.name}</h5>
                    <p class="text-muted mb-0">$${item.price.toFixed(2)} each</p>
                </div>
            </div>
            <div class="d-flex align-items-center">
                <div class="quantity-controls me-4">
                    <button class="quantity-btn" onclick="updateCartQuantity('${item.name}', -1)">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="fw-bold mx-3">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateCartQuantity('${item.name}', 1)">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
                <div class="text-end me-4">
                    <h5 class="mb-0">$${(item.price * item.quantity).toFixed(2)}</h5>
                </div>
                <button class="btn btn-danger btn-sm" onclick="removeCartItem('${item.name}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    updateTotals();
}

function updateCartQuantity(name, change) {
    const item = cart.find(item => item.name === name);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeCartItem(name);
        } else {
            saveCart();
            updateCartCount();
            displayCart();
        }
    }
}

function removeCartItem(name) {
    cart = cart.filter(item => item.name !== name);
    saveCart();
    updateCartCount();
    displayCart();
    showNotification(`${name} removed from cart`);
}

function updateTotals() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = subtotal * 0.10;
    const deliveryFee = cart.length > 0 ? 5.00 : 0;
    const total = subtotal + tax + deliveryFee;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('deliveryFee').textContent = `$${deliveryFee.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}
window.updateCartQuantity = updateCartQuantity;
window.removeCartItem = removeCartItem;

