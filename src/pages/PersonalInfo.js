import React, { useState } from "react";
import "../css/personal-info-style.css";

export default function PersonalInfo({ onBack }) {
  const [formData, setFormData] = useState(() => {
    const savedData = JSON.parse(localStorage.getItem("userProfile")) || {};
    return {
      fullName: savedData.fullName || "",
      email: savedData.email || "",
      phoneNumber: savedData.phoneNumber || "",
      blockNumber: savedData.blockNumber || "",
      floorNumber: savedData.floorNumber || "",
      flatNumber: savedData.flatNumber || "",
      facePhoto: savedData.facePhoto || null,
    };
  });

  const [errors, setErrors] = useState({});
  const [photoPreview, setPhotoPreview] = useState(
    formData.facePhoto || null
  );
  const [successMessage, setSuccessMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full Name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone Number is required";
    } else if (!/^\d{10,}$/.test(formData.phoneNumber.replace(/\D/g, ""))) {
      newErrors.phoneNumber = "Please enter a valid phone number";
    }
    if (!formData.blockNumber.trim()) {
      newErrors.blockNumber = "Block Number is required";
    }
    if (!formData.floorNumber.trim()) {
      newErrors.floorNumber = "Floor Number is required";
    }
    if (!formData.flatNumber.trim()) {
      newErrors.flatNumber = "Flat Number is required";
    }
    if (!photoPreview) {
      newErrors.facePhoto = "Face Photo is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        setErrors((prev) => ({
          ...prev,
          facePhoto: "Please upload an image file",
        }));
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({
          ...prev,
          facePhoto: "File size should be less than 5MB",
        }));
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        setPhotoPreview(event.target.result);
        setFormData((prev) => ({
          ...prev,
          facePhoto: event.target.result,
        }));
        // Clear error
        setErrors((prev) => ({
          ...prev,
          facePhoto: "",
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    // Simulate saving delay
    setTimeout(() => {
      try {
        // Save to localStorage
        const userProfile = {
          ...formData,
          facePhoto: photoPreview,
          savedAt: new Date().toISOString(),
        };
        localStorage.setItem("userProfile", JSON.stringify(userProfile));

        // Show success message
        setSuccessMessage("Details saved successfully");
        setIsLoading(false);

        // Clear message after 3 seconds and return to home
        setTimeout(() => {
          setSuccessMessage("");
          if (onBack) {
            onBack();
          }
        }, 2000);
      } catch (error) {
        setErrors((prev) => ({
          ...prev,
          submit: "Failed to save profile. Please try again.",
        }));
        setIsLoading(false);
      }
    }, 500);
  };

  const handleCancel = () => {
    if (onBack) {
      onBack();
    }
  };

  return (
    <div className="personal-info-wrapper">
      <div className="personal-info-card">
        <div className="info-header">
          <h1>Personal Information</h1>
          <p>Update your profile information and upload your photo</p>
        </div>

        {successMessage && (
          <div className="success-message">✓ {successMessage}</div>
        )}

        <form onSubmit={handleSave} className="personal-info-form">
          <div className="form-section">
            <h3>Personal Details</h3>

            <div className="form-group">
              <label htmlFor="fullName">Full Name *</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="Enter your full name"
                className={errors.fullName ? "error" : ""}
              />
              {errors.fullName && (
                <span className="error-message">{errors.fullName}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
                className={errors.email ? "error" : ""}
              />
              {errors.email && (
                <span className="error-message">{errors.email}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="phoneNumber">Phone Number *</label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                placeholder="Enter your phone number"
                className={errors.phoneNumber ? "error" : ""}
              />
              {errors.phoneNumber && (
                <span className="error-message">{errors.phoneNumber}</span>
              )}
            </div>
          </div>

          <div className="form-section">
            <h3>Address Details</h3>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="blockNumber">Block Number *</label>
                <input
                  type="text"
                  id="blockNumber"
                  name="blockNumber"
                  value={formData.blockNumber}
                  onChange={handleInputChange}
                  placeholder="e.g., A, B, C"
                  className={errors.blockNumber ? "error" : ""}
                />
                {errors.blockNumber && (
                  <span className="error-message">{errors.blockNumber}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="floorNumber">Floor Number *</label>
                <input
                  type="text"
                  id="floorNumber"
                  name="floorNumber"
                  value={formData.floorNumber}
                  onChange={handleInputChange}
                  placeholder="e.g., 1, 2, 3"
                  className={errors.floorNumber ? "error" : ""}
                />
                {errors.floorNumber && (
                  <span className="error-message">{errors.floorNumber}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="flatNumber">Flat Number *</label>
                <input
                  type="text"
                  id="flatNumber"
                  name="flatNumber"
                  value={formData.flatNumber}
                  onChange={handleInputChange}
                  placeholder="e.g., 101, 102"
                  className={errors.flatNumber ? "error" : ""}
                />
                {errors.flatNumber && (
                  <span className="error-message">{errors.flatNumber}</span>
                )}
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Face Photo</h3>

            <div className="photo-upload-container">
              <div className="photo-preview-box">
                {photoPreview ? (
                  <img src={photoPreview} alt="Face preview" className="photo-preview" />
                ) : (
                  <div className="photo-placeholder">
                    <span className="photo-icon">📷</span>
                    <p>No photo uploaded</p>
                  </div>
                )}
              </div>

              <div className="upload-section">
                <input
                  type="file"
                  id="facePhoto"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="file-input"
                />
                <label htmlFor="facePhoto" className="file-label">
                  Choose Photo
                </label>
                <p className="upload-info">
                  JPG, PNG or GIF (Max 5MB)
                </p>
                {errors.facePhoto && (
                  <span className="error-message">{errors.facePhoto}</span>
                )}
                {photoPreview && (
                  <button
                    type="button"
                    className="remove-photo-btn"
                    onClick={() => {
                      setPhotoPreview(null);
                      setFormData((prev) => ({
                        ...prev,
                        facePhoto: null,
                      }));
                    }}
                  >
                    Remove Photo
                  </button>
                )}
              </div>
            </div>
          </div>

          {errors.submit && (
            <div className="error-alert">{errors.submit}</div>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-cancel"
              onClick={handleCancel}
              disabled={isLoading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-save"
              disabled={isLoading}
            >
              {isLoading ? "Saving..." : "Save Profile"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
