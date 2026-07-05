// 1. Add your real phone number here (include country code, without + signs)
const WHATSAPP_NUMBER = "+91-8471006261" 

// 2. Sample Products Data (Replace images and prices with your items)
const products = [
    { id: 1, name: "Premium Oversized Black Tee", price: 999, img: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=500&q=80" },
    { id: 2, name: "Minimalist Silver Chain", price: 499, img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=500&q=80" },
    { id: 3, name: "Classic Cargo Pants", price: 1499, img: "https://images.unsplash.com/photo-1517423738875-5ce310acd3da?auto=format&fit=crop&w=500&q=80" }
];

let cart = [];

// 3. Load Products into the Grid
function displayProducts() {
    const container = document.getElementById('product-container');
    container.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.img}" alt="${product.name}" class="product-img">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">₹${product.price}</p>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// 4. Cart Logic
function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
}

function addToCart(id) {
    const item = products.find(p => p.id === id);
    const existingItem = cart.find(c => c.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    updateCartUI();
}

function updateCartUI() {
    const itemsContainer = document.getElementById('cart-items-container');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');

    cartCount.innerText = cart.reduce((total, item) => total + item.quantity, 0);
    
    let total = 0;
    itemsContainer.innerHTML = cart.map(item => {
        total += item.price * item.quantity;
        return `
            <div class="cart-item">
                <div>
                    <h4>${item.name}</h4>
                    <small>₹${item.price} x ${item.quantity}</small>
                </div>
                <i class="fas fa-trash" style="color:#ff3e6c; cursor:pointer;" onclick="removeFromCart(${item.id})"></i>
            </div>
        `;
    }).join('');

    cartTotal.innerText = total;
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

// 5. Checkout & WhatsApp Routing
function openCheckout() {
    if(cart.length === 0) return alert("Your cart is empty!");
    document.getElementById('checkout-modal').style.display = 'flex';
}

function closeCheckout() {
    document.getElementById('checkout-modal').style.display = 'none';
}

function sendWhatsAppOrder(event) {
    event.preventDefault();
    const name = document.getElementById('customer-name').value;
    const address = document.getElementById('customer-address').value;

    let itemDetails = cart.map(item => `- ${item.name} (Qty: ${item.quantity}) = ₹${item.price * item.quantity}`).join('\n');
    let grandTotal = document.getElementById('cart-total').innerText;

    // Create a beautifully formatted WhatsApp Text
    let message = `*🔥 NEW ORDER RECEIVED *%0A%0A`;
    message += `*Customer Name:* ${name}%0A`;
    message += `*Delivery Address:* ${address}%0A%0A`;
    message += `*Items Ordered:*%0A${encodeURIComponent(itemDetails)}%0A%0A`;
    message += `*Grand Total:* ₹${grandTotal}%0A%0A`;
    message += `Please confirm my order and share your UPI details!`;

    // Open WhatsApp link
    window.open(`https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${message}`, '_blank');
    
    // Clear cart & close
    cart = [];
    updateCartUI();
    closeCheckout();
}

// Initialize on page load
displayProducts();

