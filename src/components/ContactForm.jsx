import { useState } from 'react';

export default function ContactForm() {
    const [formData, setFormData] = useState({ 
        name: '', 
        email: '', 
        reason: '' 
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Gracias por contactarnos, ${formData.name}!`);
        console.log('Datos de contacto:', formData);
        
        // Limpiar formulario
        setFormData({ name: '', email: '', reason: '' });
    };

    return (
        <div className="contact-wrapper">
            <div className="contact-info-card">
                <h3>Información de Contacto</h3>
                <p className="contact-intro">Estamos aquí para ayudarte. Contáctanos por cualquiera de estos medios:</p>
                
                <div className="info-item">
                    <span className="icon">📍</span>
                    <div>
                        <strong>Dirección</strong>
                        <p>Av. Principal 123, Lima, Perú</p>
                    </div>
                </div>
                
                <div className="info-item">
                    <span className="icon">📞</span>
                    <div>
                        <strong>Teléfono</strong>
                        <p>+51 123 456 789</p>
                    </div>
                </div>
                
                <div className="info-item">
                    <span className="icon">✉️</span>
                    <div>
                        <strong>Email</strong>
                        <p>contacto@shopsenati.com</p>
                    </div>
                </div>

                <div className="social-links">
                    <span className="social-icon">Facebook</span>
                    <span className="social-icon">Instagram</span>
                    <span className="social-icon">Twitter</span>
                </div>
            </div>

            <div className="contact-form-container">
                <h2>Envíanos un Mensaje</h2>
                <form onSubmit={handleSubmit} className="contact-form">
                    <div className="form-field">
                        <input 
                            type="text" 
                            name="name" 
                            id="contact-name"
                            placeholder=" " 
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                        <label htmlFor="contact-name">Nombre Completo</label>
                    </div>

                    <div className="form-field">
                        <input 
                            type="email" 
                            name="email" 
                            id="contact-email"
                            placeholder=" " 
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                        <label htmlFor="contact-email">Correo Electrónico</label>
                    </div>

                    <div className="form-field">
                        <textarea
                            name="reason"
                            id="contact-reason"
                            placeholder=" "
                            value={formData.reason}
                            onChange={handleChange}
                            required
                            rows="5"
                        />
                        <label htmlFor="contact-reason">¿En qué podemos ayudarte?</label>
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="btn-submit">
                            Enviar Mensaje
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
