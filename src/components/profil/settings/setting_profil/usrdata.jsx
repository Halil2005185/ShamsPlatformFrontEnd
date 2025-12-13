import React, { useState } from "react";
function ProfileForm() {
  const [formData, setFormData] = useState({
    firstName: "sami",
    lastName: "simesim",
    userName: "sami-963",
    phone: "+49 1521 0379018",
    occupation: "Full Stack Developer",
    bio: " hallo ich bin sami ich kommme aus Sieyre",
    emil: "simesimsami@gmil.com",
  });

  const fields = [
    { label: "الاسم", name: "firstName", type: "text" },
    { label: "الاسم الاخير ", name: "lastName", type: "text" },
    { label: "اسم المستخدم", name: "userName", type: "text" },
    { label: "رقم الهاتف ", name: "phone", type: "text" },
    { label: "نبده عني", name: "bio", type: "textarea" },
    { label: "الايمبل", name: "emil", type: "text" },
  ];
  
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const [message, setMessage] = useState("");
  const [showMessage, setShowMessage] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setMessage("تم تديث المعلومات بي نجاح");
    setShowMessage(true);

    clearTimeout(window.msgTimer);

    window.msgTimer = setTimeout(() => {
      setShowMessage(false);
    }, 2000);
  };

  return (
    <div className="profile-container">
      <form onSubmit={handleSubmit} className="profile-form">
        {fields.map((field) => (
          <div className="form-group" key={field.name}>
            <label>{field.label}</label>
            {field.type === "textarea" ? (
              <textarea
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                rows="4"
              />
            ) : (
              <input
                type={field.type}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
              />
            )}
          </div>
        ))}
        <div className="update-btn">
          <button type="submit"> تحديث المعلومات </button>
        </div>
      </form>
      {showMessage && <p className="success-msg">{message}</p>}
    </div>
  );
}

export default ProfileForm;
