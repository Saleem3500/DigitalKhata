import { BrowserRouter, Routes, Route } from "react-router-dom";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap/dist/css/bootstrap.min.css";
import Home from "./components/Home.jsx";
import Detail from "./components/Detail.jsx";
import TransactionsPage from "./components/TransactionDetail.jsx";
import PrintReport from "./components/PrintReport.jsx";
import PrintDetail from "./components/Printdetail.jsx";
import setupLocatorUI from "@locator/runtime";
import "./App.css";

function App() {
  if (process.env.NODE_ENV === "development") {
    setupLocatorUI();
  }
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/detail" element={<Detail />} />
        <Route path="/transactions/:recordId" element={<TransactionsPage />} />
        <Route path="/print-report" element={<PrintReport />} />
        <Route path="/printdetail" element={<PrintDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;