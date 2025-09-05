import { useState } from 'react';
import Cookies from 'js-cookie';
import { toast } from "react-toastify"
import 'remixicon/fonts/remixicon.css';
import "./index.css"

const Login = ({ onLoginSuccess }) => {
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false);
    const handleLogin = () => {
        if (!password){
            toast.error("Please Enter Password");
            return
        }
        if (password !== import.meta.env.VITE_APP_PASSWORD) {
            toast.error("Incorrect Password")
            return
        }

        if (password === import.meta.env.VITE_APP_PASSWORD) {
            toast.success("Login Success")
            const fakeToken = 'jwt_token_123';
            Cookies.set('jwt_token', fakeToken, { expires: 1 });
            onLoginSuccess();
            window.location.reload();
        }

    };

    const handlePassword = (e) => {
        setPassword(e.target.value)
    }

    const handleShowPassword = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div className="modal">
            <div className='input-wrapper'>
                <input
                    id="password"
                    value={password}
                    onChange={handlePassword}
                    className="input-element"
                    type={showPassword ? 'text' : 'password'}
                    required
                />
                <label htmlFor="password" className="label">
                    PASSWORD
                </label>
                {showPassword ? (<i onClick={handleShowPassword} className="ri-eye-line eye"></i>) : (<i onClick={handleShowPassword} className="ri-eye-off-line eye"></i>)}
            </div>
            <p className='content'>Hint: Your Mobile Number(phonepay)</p>
            <button className='login-button' onClick={handleLogin}>Login</button>
        </div>
    );
};

export default Login;