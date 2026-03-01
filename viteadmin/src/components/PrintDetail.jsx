import React, { useState, useEffect } from "react";
import Table from "react-bootstrap/Table";

const PrintDetail = () => {
  const [printData, setPrintData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Retrieve data from sessionStorage
    const storedData = sessionStorage.getItem('printData');
    
    if (storedData) {
      try {
        const parsedData = JSON.parse(storedData);
        setPrintData(parsedData);
      } catch (error) {
        console.error("Error parsing print data:", error);
      }
    }
    
    setLoading(false);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const handleClose = () => {
    window.close();
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">لوڈ ہو رہا ہے...</span>
        </div>
        <p className="mt-2">پرنٹ کی تیاری ہو رہی ہے...</p>
      </div>
    );
  }

  return (
    <>
      {/* Print Styles */}
      <style>{`
        @media print {
          .no-print {
            display: none !important;
          }
          
          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
          
          .print-container {
            padding: 20px;
          }
          
          table {
            page-break-inside: auto;
          }
          
          tr {
            page-break-inside: avoid;
            page-break-after: auto;
          }
          
          thead {
            display: table-header-group;
          }
          
          tfoot {
            display: table-footer-group;
          }
        }
        
        @media screen {
          .print-container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 30px;
          }
        }
        
        .print-header {
          text-align: center;
          margin-bottom: 30px;
          border-bottom: 3px solid #0d6efd;
          padding-bottom: 20px;
        }
        
        .print-footer {
          margin-top: 30px;
          padding-top: 20px;
          border-top: 2px solid #dee2e6;
          text-align: center;
        }
      `}</style>

      <div className="print-container">
        {/* Action Buttons - Hidden when printing */}
        <div className="no-print mb-4 d-flex justify-content-center gap-3">
          <button 
            className="btn btn-primary btn-lg px-5"
            onClick={handlePrint}
          >
            🖨️ پرنٹ کریں
          </button>
          <button 
            className="btn btn-secondary btn-lg px-5"
            onClick={handleClose}
          >
            ❌ بند کریں
          </button>
        </div>

        {/* Print Header */}
        <div className="print-header" dir="rtl">
          <h1 className="text-primary mb-2">فہرست ریکارڈز</h1>
          <p className="mb-0">
            <strong>کل ریکارڈز:</strong> {printData.length}
          </p>
        </div>

        {/* Data Table */}
        {printData.length === 0 ? (
          <div className="alert alert-warning text-center" role="alert" dir="rtl">
            ⚠️ پرنٹ کرنے کے لیے کوئی ڈیٹا دستیاب نہیں!
          </div>
        ) : (
          <Table
            striped
            bordered
            className="text-center"
            dir="rtl"
            style={{ fontSize: '14px' }}
          >
            <thead className="table-dark">
              <tr>
                <th style={{ width: '8%' }}>نمبر شمار</th>
                <th style={{ width: '23%' }}>نام</th>
                <th style={{ width: '23%' }}>ولدیت</th>
                <th style={{ width: '23%' }}>گاؤں/شہر</th>
                <th style={{ width: '23%' }}>موبائل نمبر</th>
              </tr>
            </thead>
            <tbody>
              {printData.map((item, index) => (
                <tr key={item.id || index}>
                  <td className="fw-bold">{index + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.sonoff}</td>
                  <td>{item.city}</td>
                  <td dir="ltr">{item.phone}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
       
      </div>
    </>
  );
};

export default PrintDetail;