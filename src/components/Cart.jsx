import { useState } from 'react';
import { useShop } from '../context/ShopContext';
import CheckoutModal from './CheckoutModal';

export default function Cart() {
    const { cart, removeFromCart, updateQuantity } = useShop();
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

    const calculateTotal = () => {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    return (
        <div className="cart-container">
            <h2>🛒 Mi Carrito de Compras</h2>
            
            {cart.length === 0 ? (
                <div className="empty-cart">
                    <div className="empty-icon">🛍️</div>
                    <p>Tu carrito está vacío</p>
                    <p className="empty-subtitle">¡Agrega algunos productos para comenzar!</p>
                </div>
            ) : (
                <>
                    <div className="cart-items">
                        {cart.map((item) => (
                            <div key={item.id} className="cart-item">
                                <img src={item.image} alt={item.name} className="cart-item-image" />
                                <div className="cart-item-info">
                                    <span className="cart-item-name">{item.name}</span>
                                    <span className="cart-item-price">S/ {item.price?.toFixed(2)}</span>
                                </div>
                                
                                <div className="quantity-controls">
                                    <button 
                                        className="btn-qty"
                                        onClick={() => updateQuantity(item.id, -1)}
                                        disabled={item.quantity <= 1}
                                    >-</button>
                                    <span className="qty-value">{item.quantity}</span>
                                    <button 
                                        className="btn-qty"
                                        onClick={() => updateQuantity(item.id, 1)}
                                    >+</button>
                                </div>

                                <button 
                                    className="btn-remove"
                                    onClick={() => removeFromCart(item.id)}
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                    </div>
                    <div className="cart-summary">
                        <div className="cart-total">
                            <span>Total:</span>
                            <strong>S/ {calculateTotal().toFixed(2)}</strong>
                        </div>
                        <button 
                            className="btn-checkout"
                            onClick={() => setIsCheckoutOpen(true)}
                        >
                            Proceder al Pago
                        </button>
                    </div>
                </>
            )}

            <CheckoutModal 
                isOpen={isCheckoutOpen} 
                onClose={() => setIsCheckoutOpen(false)} 
            />
        </div>
    );
}


