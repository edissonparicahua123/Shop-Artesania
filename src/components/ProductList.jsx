import { useShop } from '../context/ShopContext';

export default function ProductList() {
    const { products, addToCart } = useShop();

    return (
        <div className="product-list">
            <h2>Nuestros Productos</h2>
            <div className="products-grid">
                {products.map((product) => (
                    <div key={product.id} className="product-card">
                        <div className="product-image-wrapper">
                            <img src={product.image} alt={product.name} className="product-image" />
                        </div>
                        <div className="product-info">
                            <h3>{product.name}</h3>
                            <p className="product-description">{product.description}</p>
                            <p className="product-price">S/ {product.price.toFixed(2)}</p>
                            <button 
                                className="btn-add-cart"
                                onClick={() => addToCart(product)}
                            >
                                <span className="cart-icon">🛒</span>
                                Agregar al Carrito
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}


