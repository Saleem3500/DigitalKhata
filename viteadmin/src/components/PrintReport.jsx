import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import moment from 'moment';

const PrintReport = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { record, transactions } = location.state || {};

  // Comma formatter function
  const formatWithCommas = (number) => {
    if (!number && number !== 0) return '-';
    return Math.round(parseFloat(number)).toLocaleString('en-US');
  };

  // Calculate running balance for each transaction
  const transactionsWithRunningBalance = transactions?.map((transaction, index) => {
    let runningBalance = 0;
    for (let i = 0; i <= index; i++) {
      const payment = parseFloat(transactions[i].raqmadaigi || 0);
      const receipt = parseFloat(transactions[i].raqmwasolli || 0);
      runningBalance += (payment - receipt);
    }
    return {
      ...transaction,
      runningBalance: Math.round(runningBalance)
    };
  }) || [];

  const totalRaqmwasolli = transactions?.reduce((sum, t) => sum + parseFloat(t.raqmwasolli || 0), 0) || 0;
  const totalRaqmadaigi = transactions?.reduce((sum, t) => sum + parseFloat(t.raqmadaigi || 0), 0) || 0;
  const currentBalance = totalRaqmadaigi - totalRaqmwasolli;

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return moment(dateString).format('DD-MM-YYYY');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleBack = () => {
    navigate(-1);
  };

  if (!record || !transactions) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger text-center">
          پرنٹ کے لیے ڈیٹا دستیاب نہیں!
        </div>
        <button className="btn btn-secondary" onClick={handleBack}>
          ← واپس
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      {/* Print Header */}
      <div className="d-print-none d-flex justify-content-between align-items-center mb-4">
        <button className="btn btn-secondary" onClick={handleBack}>
          ← واپس
        </button>
        <h2 className="text-center text-primary mb-0">پرنٹ رپورٹ</h2>
        <button className="btn btn-success" onClick={handlePrint}>
          🖨️
        </button>
      </div>

      {/* Print Content */}
      <div className="print-content">
        {/* Company Header for Print */}
        <div className="text-center mb-4 d-none d-print-block">
          <h1 className="text-primary"> ریکارڈ</h1>
          <p className="text-muted">تفصیلی لین دین کی رپورٹ</p>
          <hr />
        </div>

        {/* Record Information */}
        <div className="card shadow-sm mb-4">
          <div className="card-header bg-primary text-white fw-bold">معلومات</div>
          <div className="card-body">
            <div className="row">
              <div className="col-md-3"><strong>فون:</strong> {record.phone}</div>
              <div className="col-md-3"><strong>شہر:</strong> {record.city}</div>
              <div className="col-md-3"><strong>ولدیت:</strong> {record.sonoff}</div>
              <div className="col-md-3"><strong>نام:</strong> {record.name}</div>
            </div>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="card shadow-sm">
          <div className="card-header bg-info text-white fw-bold  text-center ">لین دین کی تفصیل</div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-bordered mb-0 text-center" dir="rtl" style={{ width: '100%' }}>
                <thead className="table-dark">
                  <tr>
                    <th style={{ padding: '10px' }}>تاریخ</th>
                    <th style={{ padding: '10px' }}>تفصیل</th>
                    <th style={{ padding: '10px' }}>رقم ادائیگی</th>
                    <th style={{ padding: '10px' }}>رقم وصولی</th>
                    <th style={{ padding: '10px' }}> بیلنس</th>
                  </tr>
                </thead>
                <tbody>
                  {transactionsWithRunningBalance.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-center py-4 text-muted">
                        📝 کوئی لین دین نہیں ملا
                      </td>
                    </tr>
                  ) : (
                    transactionsWithRunningBalance.map((transaction) => (
                      <tr key={transaction.id}>
                        <td style={{ padding: '8px' }}>{formatDate(transaction.date)}</td>
                        <td style={{ padding: '8px' }}>{transaction.description || '-'}</td>
                        <td style={{ padding: '8px' }} className="text-danger fw-bold">
                          {transaction.raqmadaigi ? formatWithCommas(transaction.raqmadaigi) : '-'}
                        </td>
                        <td style={{ padding: '8px' }} className="fw-bold">
                          {transaction.raqmwasolli ? formatWithCommas(transaction.raqmwasolli) : '-'}
                        </td>
                        <td
                          style={{ padding: '8px' }}
                          className={`fw-bold ${transaction.runningBalance >= 0 ? 'text-success' : 'text-danger'}`}
                        >
                          {formatWithCommas(transaction.runningBalance)}
                        </td>
                      </tr>
                    ))
                  )}

                  {transactionsWithRunningBalance.length > 0 && (
                    <tr className="table-secondary fw-bold">
                      <td colSpan="2" className="text-end" style={{ padding: '10px' }}>
                        کل / Total:
                      </td>
                      <td style={{ padding: '10px' }} className="text-danger">
                        {formatWithCommas(totalRaqmadaigi)}
                      </td>
                      <td style={{ padding: '10px' }}>
                        {formatWithCommas(totalRaqmwasolli)}
                      </td>
                      <td
                        style={{ padding: '10px' }}
                        className={currentBalance >= 0 ? 'text-success' : 'text-danger'}
                      >
                        {formatWithCommas(currentBalance)}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Print Footer */}
        <div className="row mt-4 d-none d-print-block">
          <div className="col-6 text-end">
            <p>تاریخ: {moment().format('DD-MM-YYYY')}</p>
          </div>
        </div>
      </div>

      {/* Print Styles */}
      <style>
        {`
          @media print {
            body * {
              visibility: hidden;
              color: black;
            }
            .print-content, .print-content * {
              visibility: visible;
            }
            .print-content {
              position: absolute;
              left: 0;
              top: 0;
              width: 100%;
            }
            .card {
              border: none !important;
              box-shadow: none !important;
            }
            .table {
              font-size: 14px;
            }
            .btn {
              display: none !important;
            }
            .d-print-none {
              display: none !important;
            }
            .d-print-block {
              display: block !important;
            }
          }
          
          @page {
            size: A4;
            margin: 20mm;
          }
        `}
      </style>
    </div>
  );
};

export default PrintReport;