import React, { useState } from "react";
function ChangePassword() {
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");
  const [showMessage, setShowMessage] = useState(false);
  const [isError, setIsError] = useState(false);

  const fields = [
    {
      label: "كلمه المرور الحاليه",
      name: "currentPassword",
      type: "password",
    },
    {
      label: "كلمه المرور الجديده",
      name: "newPassword",
      type: "password",
    },
    {
      label: "اعاده كلمه المرور",
      name: "confirmPassword",
      type: "password",
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPasswordData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage("كلمة المرور الجديدة غير متطابقة ❌");
      setIsError(true);
    } else if (!passwordData.currentPassword || !passwordData.newPassword) {
      setMessage("الرجاء تعبئة جميع الحقول");
      setIsError(true);
    } else {
      setMessage("تم تحديث كلمة المرور بنجاح ✅");
      setIsError(false);
    }

    setShowMessage(true);

    clearTimeout(window.passTimer);
    window.passTimer = setTimeout(() => {
      setShowMessage(false);
    }, 2000);
  };

  return (
    <div className="profile-container">
      <form onSubmit={handleSubmit} className="profile-form">
        {fields.map((field) => (
          <div className="form-group" key={field.name}>
            <label>{field.label}</label>
            <input
              type={field.type}
              name={field.name}
              value={passwordData[field.name]}
              onChange={handleChange}
            />
          </div>
        ))}
    <div className="update-btn">
          <button type="submit"> تحديث كلمه المرور </button>
        </div>

      </form>
        {showMessage && (
          <p className={isError ? "error-msg" : "success-msg"}>{message}</p>
        )}
    </div>
  );
}

export default ChangePassword;
