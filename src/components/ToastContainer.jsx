import { useEffect, useState } from 'react';
import '../css/toast.css';

export default function ToastContainer({ notifications, removeNotification }) {
    return (
        <div className="toast-container">
            {notifications.map(notification => (
                <div 
                    key={notification.id} 
                    className={`toast toast-${notification.type} slide-in`}
                    onClick={() => removeNotification(notification.id)}
                >
                    <div className="toast-icon">
                        {notification.type === 'success' && '✅'}
                        {notification.type === 'error' && '🗑️'}
                        {notification.type === 'info' && 'ℹ️'}
                    </div>
                    <div className="toast-message">{notification.message}</div>
                    <button className="toast-close">×</button>
                </div>
            ))}
        </div>
    );
}
