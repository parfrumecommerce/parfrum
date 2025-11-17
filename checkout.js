// Checkout JavaScript

document.addEventListener('DOMContentLoaded', function() {
    checkUserSession();
    loadOrderSummary();
    
    // Verificar si el carrito está vacío
    const cart = JSON.parse(localStorage.getItem('parfrum_cart') || '[]');
    if (cart.length === 0) {
        alert('Tu carrito está vacío');
        window.location.href = 'productos.html';
    }
});

// Cargar resumen del pedido
function loadOrderSummary() {
    const cart = JSON.parse(localStorage.getItem('parfrum_cart') || '[]');
    const orderItems = document.getElementById('orderItems');
    const subtotalAmount = document.getElementById('subtotalAmount');
    const shippingAmount = document.getElementById('shippingAmount');
    const totalAmount = document.getElementById('totalAmount');
    
    if (cart.length === 0) {
        if (orderItems) {
            orderItems.innerHTML = '<p style="text-align: center; color: #999;">No hay productos en el carrito</p>';
        }
        return;
    }
    
    let subtotal = 0;
    if (orderItems) {
        orderItems.innerHTML = '';
        
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;
            
            const orderItem = document.createElement('div');
            orderItem.className = 'order-item';
            orderItem.innerHTML = `
                <div class="order-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="order-item-details">
                    <div class="order-item-name">${item.name}</div>
                    <div class="order-item-quantity">Cantidad: ${item.quantity}</div>
                </div>
                <div class="order-item-price">
                    Bs. ${itemTotal.toFixed(2)}
                </div>
            `;
            orderItems.appendChild(orderItem);
        });
    }
    
    const shipping = 15.00;
    const total = subtotal + shipping;
    
    if (subtotalAmount) subtotalAmount.textContent = `Bs. ${subtotal.toFixed(2)}`;
    if (shippingAmount) shippingAmount.textContent = `Bs. ${shipping.toFixed(2)}`;
    if (totalAmount) totalAmount.textContent = `Bs. ${total.toFixed(2)}`;
}

// Mostrar mensaje de tarjeta
function showCardMessage() {
    showNotification('Funcionalidad de pago con tarjeta en desarrollo. Por favor usa WhatsApp.', 'info');
}

// Mostrar mensaje de QR
function showQRMessage() {
    showNotification('Funcionalidad de pago con QR en desarrollo. Por favor usa WhatsApp.', 'info');
}

// Pedir por WhatsApp
function orderViaWhatsApp() {
    const cart = JSON.parse(localStorage.getItem('parfrum_cart') || '[]');
    const user = JSON.parse(localStorage.getItem('parfrum_user') || 'null');
    
    if (cart.length === 0) {
        showNotification('Tu carrito está vacío', 'warning');
        return;
    }
    
    let message = '🌸 *PARFRUM - Nuevo Pedido* 🌸\n\n';
    
    if (user) {
        message += `👤 *Cliente:* ${user.nombre} ${user.apellido || ''}\n`;
        message += `📧 *Email:* ${user.email}\n`;
        if (user.telefono) message += `📱 *Teléfono:* ${user.telefono}\n`;
        if (user.direccion) message += `📍 *Dirección:* ${user.direccion}\n`;
        message += '\n';
    }
    
    message += '🛍️ *Productos:*\n\n';
    
    let subtotal = 0;
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        message += `${index + 1}. *${item.name}*\n`;
        message += `   • Cantidad: ${item.quantity}\n`;
        message += `   • Precio unitario: Bs. ${item.price.toFixed(2)}\n`;
        message += `   • Subtotal: Bs. ${itemTotal.toFixed(2)}\n\n`;
    });
    
    const shipping = 15.00;
    const total = subtotal + shipping;
    
    message += '💰 *RESUMEN DEL PEDIDO:*\n';
    message += `Subtotal: Bs. ${subtotal.toFixed(2)}\n`;
    message += `Envío: Bs. ${shipping.toFixed(2)}\n`;
    message += `*TOTAL: Bs. ${total.toFixed(2)}*\n\n`;
    
    message += '¿Podrías confirmar mi pedido? ¡Gracias! 💐';
    
    const phoneNumber = '59163451535';
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappURL, '_blank');
    
    // Preguntar si desea limpiar el carrito
    setTimeout(() => {
        if (confirm('¿Deseas limpiar tu carrito después de enviar el pedido?')) {
            localStorage.removeItem('parfrum_cart');
            showNotification('¡Pedido enviado exitosamente! Redirigiendo...', 'success');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
        }
    }, 1000);
}

// Mostrar notificación
function showNotification(message, type = 'info') {
    const colors = {
        success: '#4CAF50',
        error: '#FF1744',
        warning: '#FFA726',
        info: '#FF69B4'
    };
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-times-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${colors[type]};
        color: white;
        padding: 18px 28px;
        border-radius: 15px;
        z-index: 3000;
        display: flex;
        align-items: center;
        gap: 12px;
        font-weight: 700;
        box-shadow: 0 10px 40px rgba(0,0,0,0.3);
        animation: slideIn 0.3s ease;
        max-width: 400px;
        font-size: 0.95rem;
    `;
    
    notification.innerHTML = `<i class="fas ${icons[type]} fa-lg"></i> ${message}`;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}