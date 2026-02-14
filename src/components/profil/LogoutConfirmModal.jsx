import "./LogoutConfirmModal.css";
import { FaExclamationTriangle } from "react-icons/fa";

function LogoutConfirmModal({ isOpen, onConfirm, onCancel }) {
  if (!isOpen) return null;

  return (
    <div className="logout-modal-overlay" onClick={onCancel}>
      <div className="logout-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="logout-modal-icon">
          <FaExclamationTriangle />
        </div>
        <h3 className="logout-modal-title">تأكيد تسجيل الخروج</h3>
        <p className="logout-modal-message">
          هل أنت متأكد أنك تريد تسجيل الخروج؟
        </p>
        <div className="logout-modal-actions">
          <button className="logout-btn-cancel" onClick={onCancel}>
            إلغاء
          </button>
          <button className="logout-btn-confirm" onClick={onConfirm}>
            تسجيل الخروج
          </button>
        </div>
      </div>
    </div>
  );
}

export default LogoutConfirmModal;
