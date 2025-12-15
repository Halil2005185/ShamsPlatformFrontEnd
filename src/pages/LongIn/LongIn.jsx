import { Link } from "react-router-dom";
import "./LongIn.css";
function LongIn() {
    return (<div className="Halil-LongIn-main-div">
        <div className="Halil-LongIn">
            <div className="Right-Dev">
                <div className="Right-Dev-1">
                    <p className="p-1">هل لديك حساب مسبقًا؟</p>
                    <Link to={"/CreateAnAccount"}>
                        <p className="p-2">إنشاء حساب</p>
                    </Link>
                </div>
                <div className="Right-Dev-2">
                    <p className="Right-p1">أهلاً بك في منصة شمس التعليمية</p>
                    <p className="Right-p2">سجّل حسابك</p>
                </div>
                <form className="form">
                    <div className="form-div-1">
                        <label htmlFor="email">أدخل بريدك الإلكتروني</label>
                        <input type="email" id="email" placeholder="Email" />
                    </div>
                    <div className="form-div-2">
                        <label htmlFor="password">أدخل كلمة المرور</label>
                        <input type="password" id="password" placeholder="Password" />
                    </div>
                </form>
                <div className="Div-Btn">
                    <button className="Btn" type="submit">
                        <p>تسجيل الدخول</p>
                    </button>
                </div>
            </div>
            <div className="Left-Dev">
                <div className="Left-Dev-1">
                    <p className="p-3">مرحبًا بك من جديد في </p>
                    <p className="p-4">منصة شمس التعليمية</p>
                </div>
                <div>
                    <hr />
                </div>
                <p className="p-5">سجّل الدخول إلى حسابك</p>
            </div>
        </div>
    </div>
    );
}
export default LongIn;
