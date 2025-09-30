// src/components/CartWidget.jsx

import { Link } from 'react-router-dom';

// Recibe "totalQuantity" directamente como prop
const CartWidget = ({ totalQuantity }) => {

    const widgetStyle = {
        display: 'flex',
        alignItems: 'center',
        backgroundColor: '#4a4a4a',
        color: 'white',
        padding: '0.5rem',
        borderRadius: '8px',
        textDecoration: 'none',
    };

    const iconStyle = {
        marginRight: '0.5rem',
    };

    // Si la cantidad es 0, no mostramos nada.
    if (totalQuantity === 0) {
        return null;
    }

    return (
        <Link to="/cart" style={widgetStyle}>
            <span className="material-icons" style={iconStyle}>
                shopping_cart
            </span>
            {totalQuantity}
        </Link>
    );
};

export default CartWidget;