import { useState, useRef } from 'react';
import { useShop } from '../context/ShopContext';

export default function ProductForm() {
    const { addProduct } = useShop();
    const fileInputRef = useRef(null);
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        description: '',
        image: ''
    });
    const [imagePreview, setImagePreview] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Validate file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert('La imagen es muy grande. Por favor selecciona una imagen menor a 5MB.');
                return;
            }

            // Create preview
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
                setFormData(prevData => ({
                    ...prevData,
                    image: reader.result
                }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Convert price to number
        const productData = {
            name: formData.name,
            description: formData.description,
            price: parseFloat(formData.price),
            image: formData.image || `/product${Math.floor(Math.random() * 3) + 1}.png`
        };
        
        console.log('Agregando producto:', productData);
        addProduct(productData);
        
        // Limpiar formulario
        setFormData({
            name: '',
            price: '',
            description: '',
            image: ''
        });
        setImagePreview(null);
        
        // Reset file input
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    return (
        <div className="product-form-container">
            <h2>Agregar Producto</h2>
            <form onSubmit={handleSubmit} className="product-form">
                <div className="form-field">
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder=" "
                    />
                    <label htmlFor="name">Nombre del Producto</label>
                </div>

                <div className="form-field">
                    <input
                        type="number"
                        id="price"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        required
                        step="0.01"
                        min="0"
                        placeholder=" "
                    />
                    <label htmlFor="price">Precio (S/)</label>
                </div>

                <div className="form-field">
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                        placeholder=" "
                        rows="4"
                    />
                    <label htmlFor="description">Descripción</label>
                </div>

                <div className="form-field image-upload-field">
                    <label htmlFor="image" className="image-upload-label">
                        {imagePreview ? (
                            <div className="image-preview-container">
                                <img src={imagePreview} alt="Preview" className="image-preview" />
                                <span className="change-image-text">Click para cambiar imagen</span>
                            </div>
                        ) : (
                            <div className="upload-placeholder">
                                <span className="upload-icon">📷</span>
                                <span>Click aquí para subir imagen</span>
                                <span className="upload-hint">(Opcional - JPG, PNG)</span>
                            </div>
                        )}
                    </label>
                    <input
                        ref={fileInputRef}
                        type="file"
                        id="image"
                        name="image"
                        accept="image/jpeg,image/png,image/jpg,image/webp"
                        onChange={handleImageChange}
                        style={{ display: 'none' }}
                    />
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn-submit">
                        ✨ Agregar Producto
                    </button>
                </div>
            </form>
        </div>
    );
}

