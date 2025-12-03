import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import Nav from "./nav";
import "../css/home.css";

export default function Home() {
    const navigate = useNavigate();
    const { products } = useShop();
    const [currentSlide, setCurrentSlide] = useState(0);
    
    // Get first 3 products for featured section
    const featuredProducts = products.slice(0, 3);
    
    const slides = [
        {
            image: '/hero1.png',
            title: 'Artesanías Únicas',
            subtitle: 'Descubre la belleza de lo hecho a mano'
        },
        {
            image: '/hero2.png',
            title: 'Calidad Premium',
            subtitle: 'Productos elaborados por artesanos expertos'
        },
        {
            image: '/hero3.png',
            title: 'Tradición y Modernidad',
            subtitle: 'El arte ancestral en tu hogar'
        }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [slides.length]);

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    return (
        <Nav>
            <div className="home-container">
                {/* Hero Slider */}
                <section className="hero-slider">
                    <div className="slider-wrapper">
                        {slides.map((slide, index) => (
                            <div
                                key={index}
                                className={`slide ${index === currentSlide ? 'active' : ''}`}
                                style={{ backgroundImage: `url(${slide.image})` }}
                            >
                                <div className="slide-overlay"></div>
                                <div className="slide-content">
                                    <h1 className="slide-title">{slide.title}</h1>
                                    <p className="slide-subtitle">{slide.subtitle}</p>
                                    <button 
                                        className="cta-button"
                                        onClick={() => navigate('/product')}
                                    >
                                        Ver Productos
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="slider-dots">
                        {slides.map((_, index) => (
                            <button
                                key={index}
                                className={`dot ${index === currentSlide ? 'active' : ''}`}
                                onClick={() => goToSlide(index)}
                            />
                        ))}
                    </div>
                </section>

                {/* Features Section */}
                <section className="features-section">
                    <div className="container">
                        <h2 className="section-title">¿Por qué elegirnos?</h2>
                        <div className="features-grid">
                            <div className="feature-card">
                                <div className="feature-icon">🎨</div>
                                <h3>Artesanía Auténtica</h3>
                                <p>Cada pieza es única, elaborada con técnicas tradicionales</p>
                            </div>
                            <div className="feature-card">
                                <div className="feature-icon">✨</div>
                                <h3>Calidad Superior</h3>
                                <p>Materiales premium y acabados impecables</p>
                            </div>
                            <div className="feature-card">
                                <div className="feature-icon">🚚</div>
                                <h3>Envío Seguro</h3>
                                <p>Empaque especial para proteger tus productos</p>
                            </div>
                            <div className="feature-card">
                                <div className="feature-icon">💝</div>
                                <h3>Atención Personalizada</h3>
                                <p>Estamos aquí para ayudarte en todo momento</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Featured Products */}
                <section className="featured-products">
                    <div className="container">
                        <h2 className="section-title">Productos Destacados</h2>
                        <div className="products-preview">
                            {featuredProducts.map(product => (
                                <div key={product.id} className="preview-card" onClick={() => navigate('/product')}>
                                    <img src={product.image} alt={product.name} />
                                    <h3>{product.name}</h3>
                                    <p className="price">S/ {product.price.toFixed(2)}</p>
                                </div>
                            ))}
                        </div>
                        <button 
                            className="view-all-button"
                            onClick={() => navigate('/product')}
                        >
                            Ver Todos los Productos
                        </button>
                    </div>
                </section>

                {/* Call to Action */}
                <section className="cta-section">
                    <div className="container">
                        <h2>¿Listo para descubrir más?</h2>
                        <p>Explora nuestra colección completa de artesanías únicas</p>
                        <div className="cta-buttons">
                            <button 
                                className="btn-primary"
                                onClick={() => navigate('/product')}
                            >
                                Explorar Productos
                            </button>
                            <button 
                                className="btn-secondary"
                                onClick={() => navigate('/contact')}
                            >
                                Contáctanos
                            </button>
                        </div>
                    </div>
                </section>
            </div>
        </Nav>
    );
}

