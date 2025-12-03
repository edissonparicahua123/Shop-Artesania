import { useNavigate } from "react-router-dom";
import { useShop } from '../context/ShopContext';
import "../css/nav.css";

export default function Nav({ children }) {
    const navigate = useNavigate();
    const { cart } = useShop();

    const handleNavClick = (path) => {
        navigate(path);
        // Close drawer after navigation
        const drawer = document.querySelector('.mdl-layout__drawer');
        const obfuscator = document.querySelector('.mdl-layout__obfuscator');
        if (drawer && obfuscator) {
            drawer.classList.remove('is-visible');
            obfuscator.classList.remove('is-visible');
        }
    };

    const toggleDrawer = () => {
        const drawer = document.querySelector('.mdl-layout__drawer');
        const obfuscator = document.querySelector('.mdl-layout__obfuscator');
        if (drawer && obfuscator) {
            drawer.classList.toggle('is-visible');
            obfuscator.classList.toggle('is-visible');
        }
    };

    const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

    return (
        <div className="mdl-layout mdl-js-layout mdl-layout--fixed-header">
            <header className="mdl-layout__header">
                <div className="mdl-layout__header-row">
                    <span className="mdl-layout-title">Shop SENATI</span>
                    <div className="mdl-layout-spacer"></div>
                    <nav className="mdl-navigation mdl-layout--large-screen-only">
                        <a className="mdl-navigation__link" href="#" onClick={(e) => { e.preventDefault(); handleNavClick("/home"); }}>
                            Inicio
                        </a>
                        <a className="mdl-navigation__link" href="#" onClick={(e) => { e.preventDefault(); handleNavClick("/product"); }}>
                            Productos
                        </a>
                        <a className="mdl-navigation__link cart-link" href="#" onClick={(e) => { e.preventDefault(); handleNavClick("/cart"); }}>
                            Carrito
                            {cartItemCount > 0 && <span className="cart-badge">{cartItemCount}</span>}
                        </a>
                        <a className="mdl-navigation__link" href="#" onClick={(e) => { e.preventDefault(); handleNavClick("/contact"); }}>
                            Contacto
                        </a>
                    </nav>
                    <button 
                        className="mdl-button mdl-js-button mdl-button--icon mdl-layout__drawer-button"
                        onClick={toggleDrawer}
                    >
                        <i className="material-icons">menu</i>
                    </button>
                </div>
            </header>
            <div className="mdl-layout__drawer">
                <span className="mdl-layout-title">Shop SENATI</span>
                <nav className="mdl-navigation">
                    <a className="mdl-navigation__link" href="#" onClick={(e) => { e.preventDefault(); handleNavClick("/home"); }}>
                        Inicio
                    </a>
                    <a className="mdl-navigation__link" href="#" onClick={(e) => { e.preventDefault(); handleNavClick("/product"); }}>
                        Productos
                    </a>
                    <a className="mdl-navigation__link" href="#" onClick={(e) => { e.preventDefault(); handleNavClick("/cart"); }}>
                        Carrito {cartItemCount > 0 && `(${cartItemCount})`}
                    </a>
                    <a className="mdl-navigation__link" href="#" onClick={(e) => { e.preventDefault(); handleNavClick("/contact"); }}>
                        Contacto
                    </a>
                </nav>
            </div>
            <div 
                className="mdl-layout__obfuscator"
                onClick={toggleDrawer}
            ></div>
            <main className="mdl-layout__content">
                {children}
            </main>
        </div>
    );
}
