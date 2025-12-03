import { createContext, useContext, useState, useEffect } from 'react';

const ShopContext = createContext();

export function useShop() {
    return useContext(ShopContext);
}

export function ShopProvider({ children }) {
    // Initial products with images
    const initialProducts = [
        { 
            id: 1, 
            name: 'Cerámica Artesanal', 
            price: 150.00, 
            description: 'Hermosa cerámica hecha a mano con diseños tradicionales',
            image: '/product1.png'
        },
        { 
            id: 2, 
            name: 'Textil Tradicional', 
            price: 200.00, 
            description: 'Textil tejido con técnicas ancestrales y colores vibrantes',
            image: '/product2.png'
        },
        { 
            id: 3, 
            name: 'Cestería Fina', 
            price: 120.00, 
            description: 'Cesta artesanal elaborada con fibras naturales',
            image: '/product3.png'
        },
    ];

    const [products, setProducts] = useState(initialProducts);
    const [cart, setCart] = useState([]);
    const [notifications, setNotifications] = useState([]);

    // Add a new product
    const addProduct = (product) => {
        const newProduct = {
            ...product,
            id: Date.now(),
            // Use a random placeholder if no image provided
            image: product.image || `/product${Math.floor(Math.random() * 3) + 1}.png`
        };
        
        console.log('ShopContext - Adding product:', newProduct);
        
        setProducts(prevProducts => {
            const updated = [...prevProducts, newProduct];
            console.log('ShopContext - Updated products:', updated);
            return updated;
        });
        
        showNotification('success', `Producto "${product.name}" creado exitosamente`);
    };

    // Add item to cart
    const addToCart = (product) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === product.id);
            if (existingItem) {
                showNotification('info', `Cantidad actualizada: ${product.name}`);
                return prevCart.map(item => 
                    item.id === product.id 
                        ? { ...item, quantity: item.quantity + 1 } 
                        : item
                );
            }
            showNotification('success', `Agregado al carrito: ${product.name}`);
            return [...prevCart, { ...product, quantity: 1 }];
        });
    };

    // Remove item from cart
    const removeFromCart = (productId) => {
        setCart(prevCart => prevCart.filter(item => item.id !== productId));
        showNotification('error', 'Producto eliminado del carrito');
    };

    // Update item quantity
    const updateQuantity = (productId, delta) => {
        setCart(prevCart => {
            return prevCart.map(item => {
                if (item.id === productId) {
                    const newQuantity = Math.max(1, item.quantity + delta);
                    return { ...item, quantity: newQuantity };
                }
                return item;
            });
        });
    };

    // Clear cart
    const clearCart = () => {
        setCart([]);
    };

    // Show notification
    const showNotification = (type, message) => {
        const id = Date.now();
        setNotifications(prev => [...prev, { id, type, message }]);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            setNotifications(prev => prev.filter(n => n.id !== id));
        }, 3000);
    };

    const removeNotification = (id) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    };

    const value = {
        products,
        cart,
        notifications,
        addProduct,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        showNotification,
        removeNotification
    };

    return (
        <ShopContext.Provider value={value}>
            {children}
        </ShopContext.Provider>
    );
}
