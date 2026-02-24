/* ============================================
   Cinema Seat Selection - Accessible Script
   ============================================ */

const CONFIG = {
    rows: 10,
    cols: 14,
    occupancyRate: 0.12,
    pricePerSeat: 12.50
};

// State
const state = {
    selectedSeats: new Set(),
    occupiedSeats: new Set(),
    allSeats: []
};

// DOM Elements
const seatsGridElement = document.getElementById('seatsGrid');
const selectedSeatsElement = document.getElementById('selectedSeats');
const totalSeatsElement = document.getElementById('totalSeats');
const totalPriceElement = document.getElementById('totalPrice');
const resetBtn = document.getElementById('resetBtn');
const bookBtn = document.getElementById('bookBtn');

/* ============================================
   Initialize Application
   ============================================ */

function init() {
    generateOccupiedSeats();
    renderSeatGrid();
    attachEventListeners();
    updateSelectionDisplay();
    console.log('Cinema Seat Selector initialized with accessibility features');
}

/* ============================================
   Generate Random Occupied Seats
   ============================================ */

function generateOccupiedSeats() {
    const totalSeats = CONFIG.rows * CONFIG.cols;
    const numOccupied = Math.ceil(totalSeats * CONFIG.occupancyRate);
    
    for (let occupiedCount = 0; occupiedCount < numOccupied; occupiedCount++) {
        let row, col, seatId;
        
        do {
            row = Math.floor(Math.random() * CONFIG.rows);
            col = Math.floor(Math.random() * CONFIG.cols);
            const rowLetter = String.fromCharCode(65 + row);
            seatId = `${rowLetter}${col + 1}`;
        } while (state.occupiedSeats.has(seatId));
        
        state.occupiedSeats.add(seatId);
    }
}

/* ============================================
   Render Seat Grid
   ============================================ */

function renderSeatGrid() {
    seatsGridElement.innerHTML = '';
    state.allSeats = [];
    
    for (let row = 0; row < CONFIG.rows; row++) {
        for (let col = 0; col < CONFIG.cols; col++) {
            // Add spacer for central aisle (after 7th seat)
            if (col === 7) {
                const spacer = document.createElement('div');
                spacer.className = 'aisle-spacer';
                spacer.setAttribute('aria-hidden', 'true');
                seatsGridElement.appendChild(spacer);
            }
            
            const rowLetter = String.fromCharCode(65 + row);
            const seatId = `${rowLetter}${col + 1}`;
            
            const seat = document.createElement('button');
            seat.className = 'seat';
            seat.dataset.seatId = seatId;
            seat.dataset.row = rowLetter;
            seat.dataset.col = col + 1;
            seat.type = 'button';
            
            // Determine initial state
            if (state.occupiedSeats.has(seatId)) {
                seat.classList.add('occupied');
                seat.setAttribute('disabled', 'disabled');
                seat.setAttribute('aria-disabled', 'true');
                seat.setAttribute('aria-label', `Seat ${seatId} (Occupied)`);
            } else {
                seat.classList.add('available');
                seat.setAttribute('aria-label', `Seat ${seatId} (Available)`);
                seat.setAttribute('aria-pressed', 'false');
                seat.addEventListener('click', handleSeatClick);
            }
            
            seatsGridElement.appendChild(seat);
            state.allSeats.push(seat);
        }
    }
}

/* ============================================
   Handle Seat Click / Toggle
   ============================================ */

function handleSeatClick(event) {
    const seat = event.target;
    const seatId = seat.dataset.seatId;
    
    if (seat.classList.contains('occupied')) {
        return;
    }
    
    if (seat.classList.contains('selected')) {
        seat.classList.remove('selected');
        seat.setAttribute('aria-pressed', 'false');
        state.selectedSeats.delete(seatId);
    } else {
        seat.classList.add('selected');
        seat.setAttribute('aria-pressed', 'true');
        state.selectedSeats.add(seatId);
    }
    
    updateSelectionDisplay();
}

/* ============================================
   Update Selection Display
   ============================================ */

function updateSelectionDisplay() {
    const selectedArray = Array.from(state.selectedSeats).sort();
    
    if (selectedArray.length === 0) {
        selectedSeatsElement.innerHTML = '<p class="empty-message">No seats selected</p>';
        bookBtn.disabled = true;
        bookBtn.setAttribute('aria-disabled', 'true');
    } else {
        selectedSeatsElement.innerHTML = selectedArray
            .map(seatId => `<span class="seat-tag">${seatId}</span>`)
            .join('');
        bookBtn.disabled = false;
        bookBtn.setAttribute('aria-disabled', 'false');
    }
    
    // Update counts
    totalSeatsElement.textContent = selectedArray.length;
    totalPriceElement.textContent = (selectedArray.length * CONFIG.pricePerSeat).toFixed(2);
}

/* ============================================
   Keyboard Navigation & Accessibility
   ============================================ */

function setupKeyboardNavigation() {
    // Make seats navigable with Tab and selectable with Enter/Space
    state.allSeats.forEach((seat, index) => {
        if (!seat.classList.contains('occupied')) {
            seat.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSeatClick({ target: seat });
                }
                
                // Arrow key navigation
                if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || 
                    e.key === 'ArrowUp' || e.key === 'ArrowDown') {
                    e.preventDefault();
                    navigateSeat(seat, e.key);
                }
            });
        }
    });
    
    // Reset button keyboard support (already works with Tab)
    resetBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            resetBtn.click();
        }
    });
    
    // Book button keyboard support  
    bookBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (!bookBtn.disabled) {
                bookBtn.click();
            }
        }
    });
}

/* ============================================
   Navigate Between Seats with Arrow Keys
   ============================================ */

function navigateSeat(currentSeat, direction) {
    const currentRow = parseInt(currentSeat.dataset.row.charCodeAt(0) - 65);
    const currentCol = parseInt(currentSeat.dataset.col);
    
    let newRow = currentRow;
    let newCol = currentCol;
    
    switch(direction) {
        case 'ArrowUp':
            newRow = Math.max(0, currentRow - 1);
            break;
        case 'ArrowDown':
            newRow = Math.min(CONFIG.rows - 1, currentRow + 1);
            break;
        case 'ArrowLeft':
            newCol = Math.max(1, currentCol - 1);
            break;
        case 'ArrowRight':
            newCol = Math.min(CONFIG.cols, currentCol + 1);
            break;
    }
    
    const newRowLetter = String.fromCharCode(65 + newRow);
    const newSeatId = `${newRowLetter}${newCol}`;
    const newSeat = document.querySelector(`[data-seat-id="${newSeatId}"]`);
    
    if (newSeat && !newSeat.classList.contains('occupied')) {
        newSeat.focus();
    }
}

/* ============================================
   Reset Selection - BUG FIX
   ============================================ */

resetBtn.addEventListener('click', () => {
    // CRITICAL: Only remove .selected class from actual seat elements
    // Do NOT affect legend items
    const selectedSeats = document.querySelectorAll('.seats-grid .seat.selected');
    
    selectedSeats.forEach(seat => {
        seat.classList.remove('selected');
        seat.setAttribute('aria-pressed', 'false');
    });
    
    // Clear state
    state.selectedSeats.clear();
    updateSelectionDisplay();
    
    // Announce to screen readers
    announcement('Selection cleared. All selected seats have been deselected.');
});

/* ============================================
   Book Seats
   ============================================ */

bookBtn.addEventListener('click', () => {
    const selectedArray = Array.from(state.selectedSeats).sort();
    
    if (selectedArray.length === 0) {
        alert('Please select at least one seat');
        return;
    }
    
    const totalPrice = (selectedArray.length * CONFIG.pricePerSeat).toFixed(2);
    const seatsText = selectedArray.join(', ');
    
    // Show confirmation
    const message = `Booking Confirmation

Selected Seats: ${seatsText}
Number of Seats: ${selectedArray.length}
Total Price: $${totalPrice}

Thank you for your booking!`;
    
    if (confirm(message + '\n\nDo you want to proceed?')) {
        // Mark seats as occupied
        selectedArray.forEach(seatId => {
            state.occupiedSeats.add(seatId);
            const seatElement = document.querySelector(`[data-seat-id="${seatId}"]`);
            if (seatElement) {
                seatElement.classList.remove('selected', 'available');
                seatElement.classList.add('occupied');
                seatElement.setAttribute('disabled', 'disabled');
                seatElement.setAttribute('aria-disabled', 'true');
                seatElement.setAttribute('aria-pressed', 'false');
                seatElement.setAttribute('aria-label', `Seat ${seatId} (Occupied)`);
                seatElement.removeEventListener('click', handleSeatClick);
                seatElement.style.cursor = 'not-allowed';
            }
        });
        
        // Clear selection
        state.selectedSeats.clear();
        updateSelectionDisplay();
        
        // Announce to screen readers
        announcement(`Booking confirmed for ${selectedArray.length} seat(s). Total: $${totalPrice}`);
    } else {
        announcement('Booking cancelled.');
    }
});

/* ============================================
   Screen Reader Announcements (ARIA Live Region)
   ============================================ */

function announcement(message) {
    const liveRegion = selectedSeatsElement;
    liveRegion.setAttribute('role', 'status');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    
    // Create temp announcement element
    const announcement = document.createElement('span');
    announcement.textContent = message;
    announcement.style.display = 'none';
    document.body.appendChild(announcement);
    
    // Remove after announcement
    setTimeout(() => {
        document.body.removeChild(announcement);
    }, 1000);
}

/* ============================================
   Attach All Event Listeners
   ============================================ */

function attachEventListeners() {
    setupKeyboardNavigation();
}

/* ============================================
   Improved Focus Styles (Already in CSS)
   ============================================ */

// Add custom focus management
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        // Tab key already works with semantic HTML buttons
        // Just ensure focused element is visible
        setTimeout(() => {
            const focused = document.activeElement;
            if (focused) {
                focused.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }, 0);
    }
});

/* ============================================
   Start Application
   ============================================ */

document.addEventListener('DOMContentLoaded', init);

// Export for testing
window.cinemaApp = {
    config: CONFIG,
    state: () => state,
    selectSeat: (seatId) => {
        const seat = document.querySelector(`[data-seat-id="${seatId}"]`);
        if (seat) handleSeatClick({ target: seat });
    },
    clearSelection: () => resetBtn.click(),
    book: () => bookBtn.click()
};
