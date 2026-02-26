const modalCart = document.getElementById('modal-cart');

function openModal(id) {
    document.getElementById(id).classList.add('open');
    document.body.style.overflow = 'hidden'; 
}

function closeModal(id) {
    document.getElementById(id).classList.remove('open');
    document.body.style.overflow = 'auto';
}

document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', function(e) {
        if (e.target === this) closeModal(this.id);
    });
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.open').forEach(m => closeModal(m.id));
    }
})

document.addEventListener("DOMContentLoaded", () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const summaryItems = document.getElementById("summary-items");
    const subtotalEl = document.getElementById("summary-subtotal");
    const totalEl = document.getElementById("summary-total");

    
    if (cart.length === 0) {
        return; 
    }

    summaryItems.innerHTML = "";

    let subtotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        const itemDiv = document.createElement("div");
        itemDiv.classList.add("summary-line");

        itemDiv.innerHTML = `
            <span>${item.name} (x${item.quantity})</span>
            <span>₦${itemTotal.toLocaleString()}</span>
        `;

        summaryItems.appendChild(itemDiv);
    });

    
    subtotalEl.textContent = `₦${subtotal.toLocaleString()}`;
    totalEl.textContent = `₦${subtotal.toLocaleString()}`; 
});