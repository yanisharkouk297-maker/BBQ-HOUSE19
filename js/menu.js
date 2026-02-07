// ===== MENU DATA =====
const menuData = {
    burgers: [
        { name: "Chicken", price: "350 DA", category: "burgers" },
        { name: "Classic", price: "450 DA", category: "burgers" },
        { name: "Normandy Poulet", price: "500 DA", category: "burgers" },
        { name: "Normandy Viande", price: "550 DA", category: "burgers" },
        { name: "Sauvage Poulet", price: "500 DA", category: "burgers" },
        { name: "Sauvage Viande", price: "550 DA", category: "burgers" },
        { name: "Mixed", price: "550 DA", category: "burgers" },
        { name: "Happy Belly Chicken", price: "550 DA", category: "burgers" },
        { name: "Happy Belly Viande", price: "650 DA", category: "burgers" },
        { name: "Special One Chicken", price: "550 DA", category: "burgers" },
        { name: "Special One Viande", price: "600 DA", category: "burgers" },
        { name: "Carnivor", price: "650 DA", category: "burgers" },
        { name: "BBQ Burger", price: "850 DA", category: "burgers" }
    ],
    
    supplements: [
        { name: "Frites simple", price: "250 DA", category: "sides" },
        { name: "Frites gruyère", price: "350 DA", category: "sides" },
        { name: "Frites BBQ", price: "350 DA", category: "sides" },
        { name: "Camembert", price: "300 DA", category: "sides" },
        { name: "Gruyère", price: "300 DA", category: "sides" },
        { name: "Poulet fumé", price: "300 DA", category: "sides" }
    ],
    
    salades: [
        { name: "Simple", price: "300 DA", category: "sides" },
        { name: "Thon", price: "400 DA", category: "sides" },
        { name: "César", price: "500 DA", category: "sides" },
        { name: "Exotique", price: "600 DA", category: "sides" },
        { name: "BBQ", price: "700 DA", category: "sides" }
    ],
    
    pasta: [
        { name: "Bolognaise", price: "600 DA", category: "pasta" },
        { name: "Carbonara", price: "800 DA", category: "pasta" },
        { name: "Italienne", price: "900 DA", category: "pasta" },
        { name: "Crevette", price: "1100 DA", category: "pasta" },
        { name: "BBQ", price: "1300 DA", category: "pasta" }
    ],
    
    pizzaRouge: [
        { name: "Margarita", price: "350 DA", category: "pizza" },
        { name: "Végétarienne", price: "450 DA", category: "pizza" },
        { name: "Poulet", price: "500 DA", category: "pizza" },
        { name: "Merguez", price: "550 DA", category: "pizza" },
        { name: "Buffalo", price: "600 DA", category: "pizza" },
        { name: "Poulet fumé", price: "600 DA", category: "pizza" },
        { name: "3 Fromages", price: "600 DA", category: "pizza" },
        { name: "Mix", price: "600 DA", category: "pizza" },
        { name: "Thon", price: "700 DA", category: "pizza" },
        { name: "Crevette", price: "950 DA", category: "pizza" }
    ],
    
    pizzaBlanche: [
        { name: "Poulet", price: "550 DA", category: "pizza" },
        { name: "Viande", price: "650 DA", category: "pizza" },
        { name: "Poulet fumé", price: "650 DA", category: "pizza" },
        { name: "Merguez", price: "650 DA", category: "pizza" },
        { name: "Mix", price: "700 DA", category: "pizza" },
        { name: "Crevette", price: "1100 DA", category: "pizza" }
    ],
    
    pizzaMaison: [
        { name: "Chef", price: "900 DA", category: "pizza" },
        { name: "Italienne", price: "900 DA", category: "pizza" },
        { name: "Carnivor", price: "1200 DA", category: "pizza" },
        { name: "BBQ", price: "1400 DA", category: "pizza" }
    ],
    
    platsPrincipaux: [
        { name: "Escalope grillée", price: "800 DA", category: "grilled" },
        { name: "Escalope à l'anglaise", price: "900 DA", category: "grilled" },
        { name: "Escalope à la crème", price: "1000 DA", category: "grilled" },
        { name: "Entre côte grillée", price: "1300 DA", category: "grilled" },
        { name: "Rumsteck grillé", price: "1500 DA", category: "grilled" },
        { name: "Rumsteck à la crème", price: "1700 DA", category: "grilled" },
        { name: "Filet grillé", price: "1800 DA", category: "grilled" },
        { name: "Filet à la crème", price: "2000 DA", category: "grilled" },
        { name: "BBQ Mix", price: "2500 DA", category: "grilled" }
    ],
    
    sandwichs: [
        { name: "Poulet", price: "350 DA", category: "sides" },
        { name: "Merguez", price: "450 DA", category: "sides" },
        { name: "Viande", price: "550 DA", category: "sides" }
    ],
    
    tacos: [
        { name: "Poulet", price: "400 DA", category: "sides" },
        { name: "Viande", price: "500 DA", category: "sides" },
        { name: "Mix", price: "550 DA", category: "sides" },
        { name: "BBQ", price: "700 DA", category: "sides" }
    ],
    
    desserts: [
        { name: "Crème brûlée", price: "200 DA", category: "desserts" },
        { name: "Tiramisu", price: "250 DA", category: "desserts" },
        { name: "Mousse au chocolat", price: "300 DA", category: "desserts" },
        { name: "Tranche de gâteau", price: "400 DA", category: "desserts" },
        { name: "Salade de fruits", price: "450 DA", category: "desserts" },
        { name: "Cheesecake", price: "450 DA", category: "desserts" },
        { name: "Jus pressé", price: "250 DA", category: "drinks" },
        { name: "Cocktail", price: "300 DA", category: "drinks" }
    ],
    
    boissons: [
        { name: "Eau minérale", price: "50 DA", category: "drinks" },
        { name: "Canette", price: "100 DA", category: "drinks" },
        { name: "Gaz/Jus 1L", price: "150 DA", category: "drinks" },
        { name: "Schweppes", price: "200 DA", category: "drinks" },
        { name: "Mojito", price: "300 DA", category: "drinks" },
        { name: "Mojito 1L", price: "700 DA", category: "drinks" }
    ]
};

// ===== ORDER MANAGEMENT =====

class OrderManager {
    constructor() {
        this.orderItems = [];
        this.phoneNumber = '0550222353';
        this.init();
    }
    
    init() {
        this.setupOrderButton();
    }
    
    setupOrderButton() {
        // Create floating order button
        const orderButton = document.createElement('div');
        orderButton.className = 'floating-order-button';
        orderButton.innerHTML = `
            <button id="order-summary-btn" class="btn btn-primary">
                <span class="order-icon">📋</span>
                <span class="order-text">Order (<span id="order-count">0</span>)</span>
            </button>
        `;
        document.body.appendChild(orderButton);
        
        document.getElementById('order-summary-btn').addEventListener('click', () => {
            this.showOrderSummary();
        });
    }
    
    addItem(item, quantity = 1) {
        const existingItem = this.orderItems.find(orderItem => orderItem.name === item.name);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.orderItems.push({
                ...item,
                quantity: quantity
            });
        }
        
        this.updateOrderCount();
        this.showNotification(`${quantity}x ${item.name} added to order!`, 'success');
    }
    
    removeItem(itemName) {
        this.orderItems = this.orderItems.filter(item => item.name !== itemName);
        this.updateOrderCount();
    }
    
    updateQuantity(itemName, newQuantity) {
        const item = this.orderItems.find(orderItem => orderItem.name === itemName);
        if (item) {
            if (newQuantity <= 0) {
                this.removeItem(itemName);
            } else {
                item.quantity = newQuantity;
            }
            this.updateOrderCount();
        }
    }
    
    updateOrderCount() {
        const totalCount = this.orderItems.reduce((sum, item) => sum + item.quantity, 0);
        const orderCountElement = document.getElementById('order-count');
        if (orderCountElement) {
            orderCountElement.textContent = totalCount;
        }
        
        // Show/hide order button based on items
        const orderButton = document.querySelector('.floating-order-button');
        if (totalCount > 0) {
            orderButton.style.display = 'block';
        } else {
            orderButton.style.display = 'none';
        }
    }
    
    getOrderTotal() {
        return this.orderItems.reduce((total, item) => {
            const price = parseFloat(item.price.replace(' DA', '').replace(',', ''));
            return total + (price * item.quantity);
        }, 0);
    }
    
    showOrderSummary() {
        if (this.orderItems.length === 0) return;
        
        let orderMessage = 'BBQ House 19 Order:%0A%0A';
        let total = 0;
        
        this.orderItems.forEach(item => {
            const price = parseFloat(item.price.replace(' DA', '').replace(',', ''));
            const itemTotal = price * item.quantity;
            total += itemTotal;
            orderMessage += `${item.quantity}x ${item.name} - ${item.price}%0A`;
        });
        
        orderMessage += `%0ATotal: ${total.toLocaleString()} DA%0A%0APlease confirm my order!`;
        
        // Create order summary modal
        const modal = document.createElement('div');
        modal.className = 'order-modal';
        modal.innerHTML = `
            <div class="order-modal-content">
                <span class="close-modal">&times;</span>
                <h2>📋 Your Order</h2>
                <div class="order-items">
                    ${this.orderItems.map(item => `
                        <div class="order-item">
                            <span class="item-name">${item.quantity}x ${item.name}</span>
                            <span class="item-price">${item.price}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="order-total">
                    <strong>Total: ${this.getOrderTotal().toLocaleString()} DA</strong>
                </div>
                <div class="order-actions">
                    <button class="btn btn-primary" id="place-order">Place Order</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Event listeners
        modal.querySelector('.close-modal').addEventListener('click', () => {
            document.body.removeChild(modal);
        });
        
        document.getElementById('place-order').addEventListener('click', () => {
            this.placeOrder(orderMessage);
            document.body.removeChild(modal);
        });
        
        // Close on outside click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                document.body.removeChild(modal);
            }
        });
    }
    
    placeOrder(message) {
        window.location.href = `tel:${this.phoneNumber}`;
        setTimeout(() => {
            this.clearOrder();
        }, 2000);
    }
    
    clearOrder() {
        this.orderItems = [];
        this.updateOrderCount();
        this.showNotification('Order cleared!', 'info');
    }
    
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '15px 25px',
            borderRadius: '8px',
            color: 'white',
            fontWeight: '600',
            zIndex: '9999',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease',
            backgroundColor: type === 'success' ? '#4CAF50' : '#2196F3'
        });
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}

// ===== MENU RENDERING FUNCTIONS =====

class MenuRenderer {
    constructor() {
        this.menuGrid = document.getElementById('menu-grid');
        this.categoryButtons = document.querySelectorAll('.category-btn');
        this.currentCategory = 'burgers';
        this.orderManager = new OrderManager();
        this.searchInput = document.getElementById('menu-search');
        this.searchToggle = document.getElementById('search-toggle');
        this.searchWrapper = document.getElementById('search-input-wrapper');
        this.searchClear = document.getElementById('search-clear');
        this.isSearchActive = false;
        this.init();
    }
    
    init() {
        this.renderMenuItems('burgers');
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        this.categoryButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.switchCategory(e.target.dataset.category);
            });
        });
    }
    
    setupSearchFunctionality() {
        // Toggle search input
        this.searchToggle.addEventListener('click', () => {
            this.toggleSearch();
        });
        
        // Search input functionality
        this.searchInput.addEventListener('input', (e) => {
            this.handleSearch(e.target.value);
        });
        
        // Clear search
        this.searchClear.addEventListener('click', () => {
            this.clearSearch();
        });
        
        // Close search on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isSearchActive) {
                this.closeSearch();
            }
        });
        
        // Close search when clicking outside
        document.addEventListener('click', (e) => {
            if (this.isSearchActive && 
                !this.searchWrapper.contains(e.target) && 
                !this.searchToggle.contains(e.target)) {
                this.closeSearch();
            }
        });
    }
    
    toggleSearch() {
        if (this.isSearchActive) {
            this.closeSearch();
        } else {
            this.openSearch();
        }
    }
    
    openSearch() {
        this.isSearchActive = true;
        this.searchWrapper.classList.add('active');
        this.searchToggle.setAttribute('aria-expanded', 'true');
        
        // Focus input after transition
        setTimeout(() => {
            this.searchInput.focus();
        }, 300);
        
        // Deactivate category buttons during search
        this.categoryButtons.forEach(btn => {
            btn.classList.remove('active');
            btn.disabled = true;
        });
    }
    
    closeSearch() {
        this.isSearchActive = false;
        this.searchWrapper.classList.remove('active');
        this.searchToggle.setAttribute('aria-expanded', 'false');
        this.searchInput.value = '';
        
        // Reactivate category buttons
        this.categoryButtons.forEach(btn => {
            btn.disabled = false;
        });
        
        // Restore last active category
        const activeCategory = this.currentCategory || 'burgers';
        document.querySelector(`[data-category="${activeCategory}"]`).classList.add('active');
        this.renderMenuItems(activeCategory);
    }
    
    clearSearch() {
        this.searchInput.value = '';
        this.searchInput.focus();
        this.renderMenuItems(this.currentCategory);
    }
    
    handleSearch(query) {
        if (query.length === 0) {
            this.renderMenuItems(this.currentCategory);
            return;
        }
        
        const results = this.searchItems(query);
        this.renderSearchResults(results, query);
    }
    
    renderSearchResults(results, query) {
        // Clear current items
        this.menuGrid.innerHTML = '';
        
        if (results.length === 0) {
            this.menuGrid.innerHTML = '<div class="no-results">No items found matching your search</div>';
            return;
        }
        
        // Render matching items with highlighting
        results.forEach((item, index) => {
            const menuItem = this.createSearchResultItem(item, query);
            menuItem.style.animationDelay = `${index * 0.1}s`;
            this.menuGrid.appendChild(menuItem);
            
            // Trigger enter animation
            setTimeout(() => {
                menuItem.classList.add('menu-item-enter');
            }, 50);
        });
    }
    
    createSearchResultItem(item, query) {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        
        // Highlight matching text
        const highlightedName = this.highlightMatch(item.name, query);
        
        menuItem.innerHTML = `
            <h3>${highlightedName}</h3>
            <div class="menu-price">${item.price}</div>
            <div class="quantity-selector">
                <button class="qty-btn qty-minus" data-item="${item.name}">-</button>
                <span class="qty-display" id="qty-${item.name.replace(/\s+/g, '-')}" data-item="${item.name}">0</span>
                <button class="qty-btn qty-plus" data-item="${item.name}">+</button>
            </div>
        `;
        
        // Add event listeners for quantity buttons
        const minusBtn = menuItem.querySelector('.qty-minus');
        const plusBtn = menuItem.querySelector('.qty-plus');
        const qtyDisplay = menuItem.querySelector('.qty-display');
        
        minusBtn.addEventListener('click', () => {
            const currentQty = parseInt(qtyDisplay.textContent);
            if (currentQty > 0) {
                const newQty = currentQty - 1;
                qtyDisplay.textContent = newQty;
                this.orderManager.updateQuantity(item.name, newQty);
                minusBtn.disabled = newQty === 0;
            }
        });
        
        plusBtn.addEventListener('click', () => {
            const currentQty = parseInt(qtyDisplay.textContent);
            const newQty = currentQty + 1;
            qtyDisplay.textContent = newQty;
            this.orderManager.addItem(item, 1);
            minusBtn.disabled = false;
        });
        
        return menuItem;
    }
    
    highlightMatch(text, query) {
        if (!query) return text;
        
        const regex = new RegExp(`(${query})`, 'gi');
        return text.replace(regex, '<span class="search-highlight">$1</span>');
    }
    
    switchCategory(category) {
        // Close search if active
        if (this.isSearchActive) {
            this.closeSearch();
        }
        
        // Update active button
        this.categoryButtons.forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[data-category="${category}"]`).classList.add('active');
        
        // Store current category
        this.currentCategory = category;
        
        // Render filtered items
        this.renderMenuItems(category);
    }
    
    renderMenuItems(category) {
        // Clear current items with exit animation
        const currentItems = this.menuGrid.querySelectorAll('.menu-item');
        currentItems.forEach((item, index) => {
            item.style.animationDelay = `${index * 0.05}s`;
            item.classList.add('menu-item-exit');
        });
        
        // Wait for exit animations to complete
        setTimeout(() => {
            this.menuGrid.innerHTML = '';
            
            let itemsToRender = [];
            
            if (category === 'all') {
                // Combine all items
                Object.values(menuData).forEach(categoryItems => {
                    itemsToRender = itemsToRender.concat(categoryItems);
                });
            } else {
                // Get specific category items
                switch(category) {
                    case 'burgers':
                        itemsToRender = menuData.burgers;
                        break;
                    case 'pizza':
                        itemsToRender = [...menuData.pizzaRouge, ...menuData.pizzaBlanche, ...menuData.pizzaMaison];
                        break;
                    case 'grilled':
                        itemsToRender = menuData.platsPrincipaux;
                        break;
                    case 'sides':
                        itemsToRender = [...menuData.supplements, ...menuData.salades, ...menuData.sandwichs, ...menuData.tacos];
                        break;
                }
            }
            
            // Render items with enter animation
            itemsToRender.forEach((item, index) => {
                const menuItem = this.createMenuItem(item);
                menuItem.style.animationDelay = `${index * 0.1}s`;
                this.menuGrid.appendChild(menuItem);
                
                // Trigger enter animation
                setTimeout(() => {
                    menuItem.classList.add('menu-item-enter');
                }, 50);
            });
            
        }, 300);
    }
    
    createMenuItem(item) {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        menuItem.innerHTML = `
            <h3>${item.name}</h3>
            <div class="menu-price">${item.price}</div>
            <div class="quantity-selector">
                <button class="qty-btn qty-minus" data-item="${item.name}">-</button>
                <span class="qty-display" id="qty-${item.name.replace(/\s+/g, '-')}" data-item="${item.name}">0</span>
                <button class="qty-btn qty-plus" data-item="${item.name}">+</button>
            </div>
        `;
        
        // Add event listeners for quantity buttons
        const minusBtn = menuItem.querySelector('.qty-minus');
        const plusBtn = menuItem.querySelector('.qty-plus');
        const qtyDisplay = menuItem.querySelector('.qty-display');
        
        minusBtn.addEventListener('click', () => {
            const currentQty = parseInt(qtyDisplay.textContent);
            if (currentQty > 0) {
                const newQty = currentQty - 1;
                qtyDisplay.textContent = newQty;
                this.orderManager.updateQuantity(item.name, newQty);
                minusBtn.disabled = newQty === 0;
            }
        });
        
        plusBtn.addEventListener('click', () => {
            const currentQty = parseInt(qtyDisplay.textContent);
            const newQty = currentQty + 1;
            qtyDisplay.textContent = newQty;
            this.orderManager.addItem(item, 1);
            minusBtn.disabled = false;
        });
        
        return menuItem;
    }
    
    // Method to get all menu items for search functionality
    getAllItems() {
        const allItems = [];
        Object.values(menuData).forEach(categoryItems => {
            allItems.push(...categoryItems);
        });
        return allItems;
    }
    
    // Method to search menu items
    searchItems(query) {
        const allItems = this.getAllItems();
        return allItems.filter(item => 
            item.name.toLowerCase().includes(query.toLowerCase())
        );
    }
}

// ===== SEARCH FUNCTIONALITY =====

class MenuSearch {
    constructor(menuRenderer) {
        this.menuRenderer = menuRenderer;
        this.searchInput = null;
        this.searchResults = null;
        this.init();
    }
    
    init() {
        // Create search elements
        this.createSearchElements();
        this.setupEventListeners();
    }
    
    createSearchElements() {
        const menuSection = document.getElementById('menu');
        const menuHeader = menuSection.querySelector('.section-header');
        
        // Create search container
        const searchContainer = document.createElement('div');
        searchContainer.className = 'menu-search';
        searchContainer.innerHTML = `
            <div class="search-wrapper">
                <input type="text" id="menu-search" placeholder="Search menu items...">
                <button type="button" class="search-clear" id="search-clear">×</button>
            </div>
            <div class="search-results" id="search-results"></div>
        `;
        
        menuHeader.parentNode.insertBefore(searchContainer, menuHeader.nextSibling);
        this.searchInput = document.getElementById('menu-search');
        this.searchResults = document.getElementById('search-results');
    }
    
    setupEventListeners() {
        this.searchInput.addEventListener('input', (e) => {
            this.handleSearch(e.target.value);
        });
        
        document.getElementById('search-clear').addEventListener('click', () => {
            this.clearSearch();
        });
    }
    
    handleSearch(query) {
        if (query.length === 0) {
            this.hideResults();
            this.menuRenderer.renderMenuItems(this.menuRenderer.currentCategory);
            return;
        }
        
        const results = this.menuRenderer.searchItems(query);
        this.showResults(results, query);
    }
    
    showResults(results, query) {
        if (results.length === 0) {
            this.searchResults.innerHTML = `<p>No items found for "${query}"</p>`;
        } else {
            let html = `<p>Found ${results.length} item(s) for "${query}":</p><div class="results-grid">`;
            results.forEach(item => {
                html += `
                    <div class="result-item">
                        <h4>${item.name}</h4>
                        <span class="result-price">${item.price}</span>
                    </div>
                `;
            });
            html += '</div>';
            this.searchResults.innerHTML = html;
        }
        
        this.searchResults.style.display = 'block';
    }
    
    hideResults() {
        this.searchResults.style.display = 'none';
    }
    
    clearSearch() {
        this.searchInput.value = '';
        this.hideResults();
        this.menuRenderer.renderMenuItems(this.menuRenderer.currentCategory);
    }
}

// ===== MENU STATISTICS =====

class MenuStats {
    constructor() {
        this.totalItems = 0;
        this.categoryCounts = {};
        this.calculateStats();
    }
    
    calculateStats() {
        Object.keys(menuData).forEach(category => {
            const count = menuData[category].length;
            this.categoryCounts[category] = count;
            this.totalItems += count;
        });
    }
    
    getTotalItems() {
        return this.totalItems;
    }
    
    getCategoryCount(category) {
        return this.categoryCounts[category] || 0;
    }
    
    getPopularCategories(limit = 3) {
        return Object.entries(this.categoryCounts)
            .sort(([,a], [,b]) => b - a)
            .slice(0, limit)
            .map(([category, count]) => ({ category, count }));
    }
}

// ===== EXPORT =====
window.MenuRenderer = MenuRenderer;
window.MenuSearch = MenuSearch;
window.MenuStats = MenuStats;
