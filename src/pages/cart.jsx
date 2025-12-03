import Nav from "./nav";
import Cart from "../components/Cart";
import "../css/cart.css";

export default function CartPage() {
    return (
        <Nav>
            <div className="page-container">
                <div className="page-content">
                    <h1 className="page-title">Carrito de Compras</h1>
                    <p className="page-description">Gestiona tus compras</p>
                    
                    <Cart />
                </div>
            </div>
        </Nav>
    );
}
