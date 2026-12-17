// Select the total price display element
const totalElement = document.querySelector('.total')

/**
 * Calculate and update the total price of the cart
 * by summing (unit price × quantity) for each remaining product
 */
function updateTotal() {
    let total = 0
    const remainingCards = document.querySelectorAll('.card')

    remainingCards.forEach(card => {
        const unitPriceText = card.querySelector('.unit-price').textContent
        const quantityText = card.querySelector('.quantity').textContent

        // Extract numeric values from text (e.g. "100 $" → 100)
        const unitPrice = parseFloat(unitPriceText.replace('$', '').trim())
        const quantity = parseInt(quantityText)

        total += unitPrice * quantity
    })

    totalElement.textContent = `${total} $`
}

/**
 * Handle quantity increment or decrement
 * @param {HTMLElement} card - The product card element
 * @param {number} delta - +1 to increase, -1 to decrease
 */
function handleQuantityChange(card, delta) {
    const quantityElement = card.querySelector('.quantity')
    let quantity = parseInt(quantityElement.textContent)

    quantity += delta

    // Quantity cannot go below zero
    if (quantity < 0) {
        quantity = 0
    }

    quantityElement.textContent = quantity
    updateTotal()
}

/**
 * Remove a product from the cart
 * @param {HTMLElement} card - The product card element
 */
function handleDelete(card) {
    // The card is wrapped inside an outer .card-body div
    card.parentElement.remove()
    updateTotal()
}

/**
 * Toggle the "liked" state of a product (heart icon turns red)
 * @param {HTMLElement} heartIcon - The heart icon element
 */
function handleLike(heartIcon) {
    heartIcon.classList.toggle('liked')
}

/**
 * Attach all event listeners to each product card
 */
function attachEventListeners() {
    const cards = document.querySelectorAll('.card')

    cards.forEach(card => {
        const plusBtn = card.querySelector('.fa-plus-circle')
        const minusBtn = card.querySelector('.fa-minus-circle')
        const deleteBtn = card.querySelector('.fa-trash-alt')
        const heartBtn = card.querySelector('.fa-heart')

        plusBtn.addEventListener('click', () => handleQuantityChange(card, 1))
        minusBtn.addEventListener('click', () => handleQuantityChange(card, -1))
        deleteBtn.addEventListener('click', () => handleDelete(card))
        heartBtn.addEventListener('click', () => handleLike(heartBtn))
    })
}

// Initialize the shopping cart when the DOM is ready
attachEventListeners()
