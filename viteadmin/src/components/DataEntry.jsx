import React, { useState, useRef, useEffect } from "react";
import { Offcanvas } from "bootstrap";
import Swal from "sweetalert2";

const DataEntry = ({ onSave, loading = false }) => {
  const [record, setRecord] = useState({
    name: "",
    sonoff: "",
    city: "",
    phone: "",
  });

  const [formLoading, setFormLoading] = useState(false);

  // Urdu suggestion states for each field
  const [suggestions, setSuggestions] = useState({
    name: "",
    sonoff: "",
    city: ""
  });

  const [typingTimeouts, setTypingTimeouts] = useState({
    name: null,
    sonoff: null,
    city: null
  });

  const offcanvasRef = useRef(null);
  const bsOffcanvasRef = useRef(null);

  useEffect(() => {
    if (offcanvasRef.current) {
      bsOffcanvasRef.current = new Offcanvas(offcanvasRef.current);
    }

    return () => {
      if (bsOffcanvasRef.current) {
        bsOffcanvasRef.current.dispose();
      }
    };
  }, []);

  // Universal function to fetch Urdu translation for ANY field
  const fetchUrduSuggestion = async (text, fieldName) => {
    try {
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
        text
      )}&langpair=en|ur`;

      const response = await fetch(url);
      const data = await response.json();

      setSuggestions((prev) => ({
        ...prev,
        [fieldName]: data?.responseData?.translatedText || ""
      }));

    } catch (err) {
      console.error("Suggestion error:", err);
      setSuggestions((prev) => ({ ...prev, [fieldName]: "" }));
    }
  };

  // Handle input changes with debounce for each field separately
  const handleChange = (e) => {
    const { name, value } = e.target;
    setRecord({ ...record, [name]: value });

    if (name === "phone") return; // no Urdu suggestion for phone number

    // clear existing timer
    if (typingTimeouts[name]) clearTimeout(typingTimeouts[name]);

    const timeout = setTimeout(() => {
      if (value.trim() !== "") {
        fetchUrduSuggestion(value, name);
      }
    }, 400);

    setTypingTimeouts((prev) => ({ ...prev, [name]: timeout }));
  };

  // Success Alert
  const showSuccessAlert = (message) => {
    Swal.fire({
      title: "کامیابی!",
      text: message,
      icon: "success",
      confirmButtonText: "ٹھیک ہے",
      confirmButtonColor: "#198754",
      timer: 3000,
      timerProgressBar: true,
    });
  };

  // Error Alert
  const showErrorAlert = (message) => {
    Swal.fire({
      title: "خرابی!",
      text: message,
      icon: "error",
      confirmButtonText: " ٹھیک ہے",
      confirmButtonColor: "#dc3545",
    });
  };

  // Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);

    try {
      await onSave(record);
      showSuccessAlert("ریکارڈ کامیابی سے محفوظ کر لیا گیا!");

      setRecord({ name: "", sonoff: "", city: "", phone: "" });
      setSuggestions({ name: "", sonoff: "", city: "" });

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

  const handleOpen = () => {
    if (bsOffcanvasRef.current) {
      bsOffcanvasRef.current.show();
    }
  };

  return (
    <>
      <button
        className="btn btn-success px-4"
        type="button"
        onClick={handleOpen}
        disabled={loading}
      >
        {loading ? "..." : "+ نیا ریکارڈ"}
      </button>

      <div
        ref={offcanvasRef}
        className="offcanvas offcanvas-end"
        tabIndex="-1"
        id="offcanvasNewRecord"
        aria-labelledby="offcanvasNewRecordLabel"
        dir="rtl"
      >
        <div className="offcanvas-header">
          <h5 id="offcanvasNewRecordLabel" className="fw-bold">
            نیا ریکارڈ شامل کریں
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

            {/* NAME */}
            <div className="mb-3 text-end">
              <label className="form-label fw-semibold">نام </label>
              <input
                type="text"
                className="form-control text-end"
                name="name"
                value={record.name}
                onChange={handleChange}
                required
                disabled={formLoading}
              />

              {suggestions.name && (
                <div
                  className="mt-2 text-primary fw-bold"
                  style={{ cursor: "pointer" }}
                  onClick={() =>
                    setRecord({ ...record, name: suggestions.name })
                  }
                >
                  🔽 اردو مشورہ: {suggestions.name}
                </div>
              )}
            </div>

            {/* SON OF */}
            <div className="mb-3 text-end">
              <label className="form-label fw-semibold">ولد </label>
              <input
                type="text"
                className="form-control text-end"
                name="sonoff"
                value={record.sonoff}
                onChange={handleChange}
                required
                disabled={formLoading}
              />

              {suggestions.sonoff && (
                <div
                  className="mt-2 text-primary fw-bold"
                  style={{ cursor: "pointer" }}
                  onClick={() =>
                    setRecord({ ...record, sonoff: suggestions.sonoff })
                  }
                >
                  🔽 اردو مشورہ: {suggestions.sonoff}
                </div>
              )}
            </div>

            {/* CITY */}
            <div className="mb-3 text-end">
              <label className="form-label fw-semibold">شہر </label>
              <input
                type="text"
                className="form-control text-end"
                name="city"
                value={record.city}
                onChange={handleChange}
                required
                disabled={formLoading}
              />

              {suggestions.city && (
                <div
                  className="mt-2 text-primary fw-bold"
                  style={{ cursor: "pointer" }}
                  onClick={() =>
                    setRecord({ ...record, city: suggestions.city })
                  }
                >
                  🔽 اردو مشورہ: {suggestions.city}
                </div>
              )}
            </div>

            {/* PHONE */}
            <div className="mb-3 text-end">
              <label className="form-label fw-semibold">فون نمبر</label>
              <input
                type="number"
                className="form-control text-end"
                name="phone"
                value={record.phone}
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
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                    aria-hidden="true"
                  ></span>
                  محفوظ ہو رہا ہے...
                </>
              ) : (
                "ریکارڈ محفوظ کریں"
              )}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default DataEntry;
