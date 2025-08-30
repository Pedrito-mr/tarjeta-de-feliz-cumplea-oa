// CÓDIGO DE LA TARJETA POP-UP
// Este código hace que se muestre u oculte la tarjeta
const openCardBtn = document.getElementById('openCardBtn');
const cardModal = document.getElementById('cardModal');
const closeBtn = document.querySelector('.close-btn');

openCardBtn.onclick = function() {
    cardModal.style.display = 'flex';
    // Este código hará que el confeti explote cuando se abra la carta
    confetti({
        particleCount: 150, // Más confeti
        spread: 120, // Más dispersión
        origin: { y: 0.6 } // Desde donde sale
    });
}

closeBtn.onclick = function() {
    cardModal.style.display = 'none';
}

// Cierra la tarjeta si el usuario hace clic fuera de ella
window.onclick = function(event) {
    if (event.target == cardModal) {
        cardModal.style.display = 'none';
    }
}