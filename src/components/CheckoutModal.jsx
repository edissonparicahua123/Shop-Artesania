import { useShop } from '../context/ShopContext';
import '../css/checkout.css';

export default function CheckoutModal({ isOpen, onClose }) {
    const { cart, clearCart, showNotification } = useShop();

    if (!isOpen) return null;

    const calculateTotal = () => {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    const handlePayment = () => {
        // Simulate payment processing
        setTimeout(() => {
            clearCart();
            showNotification('success', '¡Compra realizada con éxito! Gracias por tu preferencia.');
            onClose();
        }, 1500);
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h2>Resumen de Compra</h2>
                    <button className="close-button" onClick={onClose}>×</button>
                </div>
                
                <div className="modal-body">
                    <div className="checkout-items">
                        {cart.map((item, index) => (
                            <div key={index} className="checkout-item">
                                <div className="item-details">
                                    <span className="item-name">{item.name}</span>
                                    <span className="item-quantity">x{item.quantity}</span>
                                </div>
                                <span className="item-price">S/ {(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                    
                    <div className="checkout-total">
                        <span>Total a Pagar:</span>
                        <strong>S/ {calculateTotal().toFixed(2)}</strong>
                    </div>

                    <div className="payment-methods">
                        <p>Método de Pago</p>
                        <div className="methods-grid">
                            <div className="method-card selected">💳 Tarjeta</div>
                            <div className="method-card">📱 Yape/Plin</div>
                            <div className="method-card">💵 Efectivo</div>
                        </div>
                    </div>
                </div>

                <div className="modal-footer">
                    <button className="btn-cancel" onClick={onClose}>Cancelar</button>
                    <button className="btn-pay" onClick={handlePayment}>Pagar Ahora</button>
                </div>
            </div>
        </div>
    );
}
