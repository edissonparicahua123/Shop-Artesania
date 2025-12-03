import Nav from "./nav";
import ContactForm from "../components/ContactForm";
import "../css/contact.css";

export default function Contact() {
    return (
        <Nav>
            <div className="page-container">
                <div className="page-content">
                    <h1 className="page-title">Contacto</h1>
                    <p className="page-description">Envíanos tus consultas o comentarios</p>
                    
                    <ContactForm />
                </div>
            </div>
        </Nav>
    );
}
