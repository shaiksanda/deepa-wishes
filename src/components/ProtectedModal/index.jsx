
import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import Login from '../Login';

const ProtectedModal = ({ children }) => {
    const [showLogin, setShowLogin] = useState(false);

    useEffect(() => {
        if (showLogin) {
            document.body.style.overflow = "hidden"; // stop scroll
        } else {
            document.body.style.overflow = "auto";   // restore scroll
        }
    }, [showLogin]);


    useEffect(() => {
        const token = Cookies.get('jwt_token');

        if (!token) {
            setShowLogin(true);
        }
    }, []);

    return (
        <>
            {showLogin && (
                <div className="overlay">
                    <Login onLoginSuccess={() => setShowLogin(false)} />
                </div>
            )}
            {children}

        </>
    );
};

export default ProtectedModal;
