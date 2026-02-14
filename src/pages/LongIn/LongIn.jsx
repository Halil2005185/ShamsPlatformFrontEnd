import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./LongIn.css";
import TeamBanner from "../../components/team-banner/team-banner.jsx";
import { loginUser } from "../../api/auth.js";
import { useAuth } from "../../context/AuthContext";

function LongIn() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        if (!username || !password) {
            setError("يرجى إدخال اسم المستخدم وكلمة المرور");
            setLoading(false);
            return;
        }

        try {
            const response = await loginUser(username, password);
            // Update auth context
            if (response.user) {
                login(response.user);
            }
            // Login successful - redirect to user dashboard
            navigate("/profile");
        } catch (err) {
            // Handle error from API
            const errorMessage = err.response?.data?.message || "فشل تسجيل الدخول. يرجى التحقق من بياناتك";
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
        <div className="login-wrapper">
            <div className="login-container">
                {/* Left Side (Welcome/Register) */}
                <div className="login-side welcome-side">
                    <div className="welcome-content">
                        <h2>أهلاً بك في منصة شمس التعليمية</h2>
                        <p>هل لا تملك حساباً بعد؟</p>
                        <Link to="/CreateAnAccount" className="register-link">
                            إنشاء حساب جديد
                        </Link>
                    </div>
                </div>

                {/* Right Side (Login Form) */}
                <div className="login-side form-side">
                    <div className="form-content">
                        <div className="form-header">
                            <h1>تسجيل الدخول</h1>
                            <p>مرحباً بك مجدداً، يرجى إدخال بياناتك</p>
                        </div>

                        {error && (
                            <div className="error-message" style={{
                                color: "#ff4444",
                                backgroundColor: "#ffe6e6",
                                padding: "10px",
                                borderRadius: "5px",
                                marginBottom: "15px",
                                textAlign: "center"
                            }}>
                                {error}
                            </div>
                        )}

                        <form className="login-form" onSubmit={handleSubmit}>
                            <div className="input-group">
                                <label htmlFor="username">اسم المستخدم</label>
                                <input 
                                    type="text" 
                                    id="username" 
                                    placeholder="أدخل اسم المستخدم"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                    disabled={loading}
                                />
                            </div>

                            <div className="input-group">
                                <label htmlFor="password">كلمة المرور</label>
                                <input 
                                    type="password" 
                                    id="password" 
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    disabled={loading}
                                />
                            </div>

                            <button 
                                className="btn-primary" 
                                type="submit"
                                disabled={loading}
                            >
                                {loading ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>

          <TeamBanner
             text= "تم تطوير هذه الصفحة من قبل الطالب خليل"
         />
        </div>
    );
}

export default LongIn;
