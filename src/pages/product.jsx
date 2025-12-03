import Nav from "./nav";
import ProductList from "../components/ProductList";
import ProductForm from "../components/ProductForm";
import "../css/product.css";

export default function Product() {
    return (
        <Nav>
            <div className="page-container">
                <div className="page-content">
                    <h1 className="page-title">Gestión de Productos</h1>
                    <p className="page-description">Administra el catálogo de productos</p>
                    
                    <div className="product-sections">
                        <ProductForm />
                        <ProductList />
                    </div>
                </div>
            </div>
        </Nav>
    );
}