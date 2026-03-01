import React from "react";
import { useNavigate } from "react-router-dom";
import Abu from "../assets/hajifatehmuhammad.jpeg";

const Home = () => {
  const navigate = useNavigate();

  return (
    <>
      <section 
        className="row mt-4 align-items-center justify-content-center min-vh-100 p-4"
        style={{ overflow: "hidden" }}
      >
        {/* Text Content Section */}
        <div className="col-lg-5 col-md-6 mb-4 mb-md-0">
          <h1 
            className="fw-bold text-dark mb-4 text-center text-md-start"
            style={{
              fontSize: "2.5rem",
              fontFamily: "'Noto Naskh Arabic', 'Scheherazade New', serif",
              lineHeight: "1.4"
            }}
          >
            بِسْمِ اللّٰہِ الرَّحْمٰنِ الرَّحِیْمِ<br/>
            اِیَّاكَ نَعْبُدُ وَ اِیَّاكَ نَسْتَعِیْنُ
          </h1>
          
          <h2 className="text-primary mb-3 text-center text-md-start" style={{ fontSize: "1.8rem" }}>
            Dedicated to my beloved father
          </h2>
          
          <h3 className="fw-bold text-secondary mb-4 text-center text-md-start" style={{ fontSize: "2rem" }}>
            Haji Fateh Muhammad
          </h3>

          <h4
            className="fst-italic text-muted mb-4 text-center text-md-start"
            dir="rtl"
            lang="ur"
            style={{ fontSize: "1.4rem", lineHeight: "1.6" }}
          >
            اللہ پاک اِن کے درجات کو بلند فرمائے۔ آمین۔
            <br />
            — دعا گو محمد سلیم بھٹی
          </h4>

          <div className="text-center text-md-start">
            <button
              type="button"
              className="btn btn-primary px-5 py-3 fw-semibold"
              onClick={() => navigate("/detail")}
              style={{ fontSize: "1.1rem" }}
            >
              Get Started
            </button>
          </div>
        </div>

        {/* Image Section */}
        <div className="col-lg-5 col-md-6 text-center">
          <div className="d-flex flex-column align-items-center">
            <div className="mb-4">
              <img
                src={Abu}
                alt="Haji Fateh Muhammad"
                className="shadow-lg img-fluid rounded"
                style={{ 
                  width: "100%", 
                  maxWidth: "400px", 
                  height: "500px", 
                  objectFit: "cover" 
                }}
              />
            </div>
            
            {/* Centered Date */}
            <div>
              <h2 className="fw-semibold text-secondary" style={{ fontSize: "1.8rem" }}>
                1945 – 2019
              </h2>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;