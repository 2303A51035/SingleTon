// --- 1. SINGLETON PATTERN: Shopping Cart ---
// Ensures only one instance of the cart exists globally.
class ShoppingCart {
    constructor() {
        if (ShoppingCart.instance) {
            console.log("Returning existing cart instance.");
            return ShoppingCart.instance;
        }
        console.log("Creating a new cart instance.");
        this.items = [];
        ShoppingCart.instance = this;
    }
    addItem(item) { this.items.push(item); }
    getItems() { return this.items; }
}
const cartInstance = new ShoppingCart();
Object.freeze(cartInstance); // Prevents accidental modification of the instance

// --- 2. FACTORY METHOD PATTERN: Payment Processors ---
// Creates different payment objects based on a type string.
class CreditCardProcessor { process(amount) { return `Processing credit card payment of ₹${amount}.`; } }
class UPIProcessor { process(amount) { return `Processing UPI payment of ₹${amount}.`; } }
class PayPalProcessor { process(amount) { return `Processing PayPal payment of ₹${amount}.`; } }

class PaymentMethodFactory {
    createPaymentMethod(type) {
        switch (type) {
            case 'creditcard': return new CreditCardProcessor();
            case 'upi': return new UPIProcessor();
            case 'paypal': return new PayPalProcessor();
            default: throw new Error("Invalid payment method");
        }
    }
}

// --- 3. ABSTRACT FACTORY PATTERN: UI Themes ---
// Creates families of related UI elements (buttons, banners).
class StandardButton { render() { return "Standard Button"; } }
class StandardBanner { render() { return "Standard Company Banner"; } }
class DiwaliButton { render() { return "Festive Orange Button"; } }
class DiwaliBanner { render() { return "Happy Diwali Sale Banner!"; } }

class StandardThemeFactory {
    createButton() { return new StandardButton(); }
    createBanner() { return new StandardBanner(); }
}
class DiwaliSaleThemeFactory {
    createButton() { return new DiwaliButton(); }
    createBanner() { return new DiwaliBanner(); }
}

// --- 4. BUILDER PATTERN: Product Search Query ---
// Constructs a complex object step-by-step.
class ProductSearchQuery {
    constructor({ category, brand }) {
        this.query = `Searching for: Category=${category}, Brand=${brand}`;
    }
}
class ProductFilterBuilder {
    constructor() { this.category = 'all'; this.brand = 'all'; }
    withCategory(category) { this.category = category; return this; }
    withBrand(brand) { this.brand = brand; return this; }
    build() { return new ProductSearchQuery(this); }
}

// --- 5. PROTOTYPE PATTERN: Customizable Product ---
// Creates new objects by cloning a prototype.
class CustomizableTshirt {
    constructor(color = 'white', size = 'L') { this.color = color; this.size = size; }
    clone() { return new CustomizableTshirt(this.color, this.size); }
    getInfo() { return `T-shirt: Size ${this.size}, Color: ${this.color}`; }
}


// --- DOM MANIPULATION & EVENT LISTENERS ---
document.addEventListener('DOMContentLoaded', () => {

    // 1. Singleton Demo Logic
    const addLaptopBtn = document.getElementById('add-laptop-btn');
    const addMouseBtn = document.getElementById('add-mouse-btn');
    const cartItemsUl = document.getElementById('cart-items');

    function updateCartDisplay() {
        cartItemsUl.innerHTML = '';
        const items = cartInstance.getItems();
        if (items.length === 0) {
            cartItemsUl.innerHTML = '<li>(Cart is empty)</li>';
        } else {
            items.forEach(item => {
                const li = document.createElement('li');
                li.textContent = `${item.name} - ₹${item.price}`;
                cartItemsUl.appendChild(li);
            });
        }
    }
    addLaptopBtn.addEventListener('click', () => {
        cartInstance.addItem({ name: 'Gaming Laptop', price: 80000 });
        updateCartDisplay();
    });
    addMouseBtn.addEventListener('click', () => {
        cartInstance.addItem({ name: 'Wireless Mouse', price: 1500 });
        updateCartDisplay();
    });

    // 2. Factory Method Demo Logic
    const paymentFactory = new PaymentMethodFactory();
    const paymentBtn = document.getElementById('process-payment-btn');
    const paymentSelect = document.getElementById('payment-method');
    const paymentStatus = document.getElementById('payment-status');
    paymentBtn.addEventListener('click', () => {
        const processor = paymentFactory.createPaymentMethod(paymentSelect.value);
        paymentStatus.textContent = processor.process(4999);
    });

    // 3. Abstract Factory Demo Logic
    let isSaleTheme = false;
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const themedButton = document.getElementById('themed-button');
    const themedBanner = document.getElementById('themed-banner');
    function applyTheme() {
        const factory = isSaleTheme ? new DiwaliSaleThemeFactory() : new StandardThemeFactory();
        themedButton.textContent = factory.createButton().render();
        themedBanner.textContent = factory.createBanner().render();
        document.body.classList.toggle('sale-theme', isSaleTheme);
    }
    themeToggleBtn.addEventListener('click', () => {
        isSaleTheme = !isSaleTheme;
        applyTheme();
    });
    applyTheme(); // Initial theme apply

    // 4. Builder Demo Logic
    const filterForm = document.getElementById('filter-form');
    const filterResults = document.getElementById('filter-results');
    filterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const category = document.getElementById('filter-category').value;
        const brand = document.getElementById('filter-brand').value;
        const builder = new ProductFilterBuilder();
        const query = builder.withCategory(category).withBrand(brand).build();
        filterResults.textContent = query.query;
    });

    // 5. Prototype Demo Logic
    const defaultTshirt = new CustomizableTshirt();
    const customizeBtn = document.getElementById('customize-btn');
    const customProductDisplay = document.getElementById('custom-product-display');
    const colors = ['Red', 'Blue', 'Green', 'Black', 'Purple'];
    customizeBtn.addEventListener('click', () => {
        const customTshirt = defaultTshirt.clone();
        customTshirt.color = colors[Math.floor(Math.random() * colors.length)];
        customProductDisplay.textContent = customTshirt.getInfo();
    });
});