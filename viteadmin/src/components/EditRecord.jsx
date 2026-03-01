import React, { useState, useEffect, useRef } from "react";
import { Offcanvas } from "bootstrap";
import Swal from 'sweetalert2';

const EditRecord = ({ record, onSave, onClose, loading = false }) => {
  const [formData, setFormData] = useState({
    id: null,
    name: "",
    sonoff: "",
    city: "",
    phone: "",
  });

  const [formLoading, setFormLoading] = useState(false);
  const offcanvasRef = useRef(null);
  const bsOffcanvasRef = useRef(null);

  // Initialize Bootstrap Offcanvas and show when record is provided
  useEffect(() => {
    if (offcanvasRef.current && !bsOffcanvasRef.current) {
      bsOffcanvasRef.current = new Offcanvas(offcanvasRef.current);
      
      // Add event listener for when offcanvas is hidden
      offcanvasRef.current.addEventListener('hidden.bs.offcanvas', () => {
        onClose();
      });
    }

    if (record && bsOffcanvasRef.current) {
      setFormData(record);
      bsOffcanvasRef.current.show();
    }

    // Cleanup
    return () => {
      if (bsOffcanvasRef.current) {
        bsOffcanvasRef.current.dispose();
        bsOffcanvasRef.current = null;
      }
    };
  }, [record]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const showSuccessAlert = (message) => {
    Swal.fire({
      title: 'کامیابی!',
      text: message,
      icon: 'success',
      confirmButtonText: 'ٹھیک ہے',
      confirmButtonColor: '#198754',
      timer: 3000,
      timerProgressBar: true,
    });
  };

  const showErrorAlert = (message) => {
    Swal.fire({
      title: 'خرابی!',
      text: message,
      icon: 'error',
      confirmButtonText: 'ٹھیک ہے',
      confirmButtonColor: '#dc3545',
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);

    try {
      await onSave(formData);
      showSuccessAlert("ریکارڈ کامیابی سے اپ ڈیٹ کر لیا گیا!");
      
      // Close offcanvas using Bootstrap API
      if (bsOffcanvasRef.current) {
        bsOffcanvasRef.current.hide();
      }
    } catch (error) {
      showErrorAlert("ریکارڈ محفوظ نہیں کیا جا سکا! براہ کرم دوبارہ کوشش کریں۔");
      console.error("Error saving record:", error);
    } finally {
      setFormLoading(false);
    }
  };

  if (!record) return null;

  return (
    <div
      ref={offcanvasRef}
      className="offcanvas offcanvas-end"
      tabIndex="-1"
      id="offcanvasEditRecord"
      aria-labelledby="offcanvasEditRecordLabel"
      dir="rtl"
    >
      <div className="offcanvas-header">
        <h5 id="offcanvasEditRecordLabel" className="fw-bold">
          ریکارڈ میں ترمیم کریں
        </h5>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
          disabled={formLoading}
        ></button>
      </div>

      <div className="offcanvas-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3 text-end">
            <label className="form-label fw-semibold">نام</label>
            <input
              type="text"
              className="form-control text-end"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              disabled={formLoading}
            />
          </div>

          <div className="mb-3 text-end">
            <label className="form-label fw-semibold">ولد</label>
            <input
              type="text"
              className="form-control text-end"
              name="sonoff"
              value={formData.sonoff}
              onChange={handleChange}
              required
              disabled={formLoading}
            />
          </div>

          <div className="mb-3 text-end">
            <label className="form-label fw-semibold">شہر</label>
            <input
              type="text"
              className="form-control text-end"
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
              disabled={formLoading}
            />
          </div>

          <div className="mb-3 text-end">
            <label className="form-label fw-semibold">فون نمبر</label>
            <input
              type="text"
              className="form-control text-end"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              disabled={formLoading}
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-success w-100 fw-semibold"
            disabled={formLoading}
          >
            {formLoading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                محفوظ ہو رہا ہے...
              </>
            ) : (
              "تبدیلی محفوظ کریں"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditRecord;