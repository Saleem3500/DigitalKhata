import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Table from "react-bootstrap/Table";
import Swal from 'sweetalert2';
import axios from 'axios';
import moment from 'moment';
import BASE_URL from '../config/baseurl';

const TransactionsPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [record, setRecord] = useState(null);
  const [descriptionSuggestion, setDescriptionSuggestion] = useState("");
  const [typingTimerDesc, setTypingTimerDesc] = useState(null);
  const [formData, setFormData] = useState({
    date: "",
    description: "",
    raqmadaigi: "",
    raqmwasolli: "",
    balance: ""
  });
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formLoading, setFormLoading] = useState(false);

  const { recordId } = useParams();
  const navigate = useNavigate();
  const API_BASE = BASE_URL;

  // Comma formatter function
  const formatWithCommas = (value) => {
    return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // Urdu labels only
  const t = {
    back: "← واپس",
    title: "تفصیلی کھاتہ",
    info: "معلومات",
    name: "نام:",
    sonOf: "ولدیت:",
    city: "شہر:",
    phone: "فون:",
    editTransaction: "لین دین میں ترمیم کریں",
    addTransaction: "نیا لین دین شامل کریں",
    date: "تاریخ",
    description: "تفصیل",
    payment: "رقم ادائیگی",
    receipt: "رقم وصولی",
    balance: "بقایا جات",
    save: "محفوظ کریں",
    update: "اپ ڈیٹ کریں",
    cancel: "منسوخ",
    actions: "عمل",
    noTransactions: "📝 کوئی لین دین نہیں ملا",
    total: "Total PKR:",
    hint: "💡 ہدایت: صرف ایک فیلڈ درج کریں - یا تو رقم ادائیگی یا رقم وصولی",
    transactionDetails: "لین دین کی تفصیل"
  };

  // Urdu suggestions for common names
  const urduNameSuggestions = {
    "niyondra": "نیوندرا",
    "neondra": "نیوندرا",
    "mithayi": " مٹھائی",
    "nayandra": "نیوندرا"
  };

  const getUrduSuggestion = (text) => {
    const lowerText = text.toLowerCase().trim();
    return urduNameSuggestions[lowerText] || "";
  };

  const getDescriptionSuggestion = async (text) => {
    // First check for predefined Urdu suggestions
    const predefinedSuggestion = getUrduSuggestion(text);
    if (predefinedSuggestion) {
      setDescriptionSuggestion(predefinedSuggestion);
      return;
    }

    // If no predefined suggestion, use translation API
    try {
      const response = await axios.get(
        "https://api.mymemory.translated.net/get",
        {
          params: { q: text, langpair: "en|ur" },
        }
      );

      const urdu = response.data?.responseData?.translatedText;
      setDescriptionSuggestion(urdu || "");
    } catch (err) {
      console.error("Description Suggestion Error:", err);
      setDescriptionSuggestion("");
    }
  };

  // Fetch data
  useEffect(() => {
    if (recordId) {
      fetchRecordAndTransactions();
    }
  }, [recordId]);

  const fetchRecordAndTransactions = async () => {
    try {
      setLoading(true);

      const recordResponse = await axios.get(`${API_BASE}/records/${recordId}`);
      setRecord(recordResponse.data);

      const transactionsResponse = await axios.get(`${API_BASE}/transactions/record/${recordId}`);
      setTransactions(transactionsResponse.data);

    } catch (error) {
      console.error("Error fetching data:", error);
      showErrorAlert("ڈیٹا لوڈ کرنے میں خرابی!");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Urdu suggestion for description
    if (name === "description") {
      if (typingTimerDesc) clearTimeout(typingTimerDesc);

      const timer = setTimeout(() => {
        if (value.trim() !== "") {
          getDescriptionSuggestion(value);
        }
      }, 400);

      setTypingTimerDesc(timer);
    }

    // One-field-only rule - only clear other field when actively entering a positive value
    if (name === "raqmadaigi") {
      if (value !== "" && value !== "0" && parseFloat(value) > 0) {
        setFormData({
          ...formData,
          raqmadaigi: value,
          raqmwasolli: ""
        });
        return;
      }
    }

    if (name === "raqmwasolli") {
      if (value !== "" && value !== "0" && parseFloat(value) > 0) {
        setFormData({
          ...formData,
          raqmwasolli: value,
          raqmadaigi: ""
        });
        return;
      }
    }

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const showSuccessAlert = (message) => {
    Swal.fire({
      title: 'کامیابی!',
      text: message,
      icon: 'success',
      confirmButtonText: 'ٹھیک ہے',
      confirmButtonColor: '#198754',
      timer: 2000,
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

  const validateForm = () => {
    const hasPayment = formData.raqmadaigi !== "" && formData.raqmadaigi !== null;
    const hasReceipt = formData.raqmwasolli !== "" && formData.raqmwasolli !== null;

    if (!hasPayment && !hasReceipt) {
      showErrorAlert("براہ کرم یا تو رقم ادائیگی یا رقم وصولی درج کریں!");
      return false;
    }

    if (hasPayment && hasReceipt) {
      showErrorAlert("صرف ایک فیلڈ درج کریں: یا تو رقم ادائیگی یا رقم وصولی!");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setFormLoading(true);

    try {
      const raqmadaigiValue = parseFloat(formData.raqmadaigi) || 0;
      const raqmwasolliValue = parseFloat(formData.raqmwasolli) || 0;

      if (editingTransaction) {
        await axios.put(`${API_BASE}/transactions/${editingTransaction.id}`, {
          date: formData.date,
          description: formData.description,
          raqmadaigi: raqmadaigiValue,
          raqmwasolli: raqmwasolliValue,
          balance: 0 // Will be recalculated
        });

        showSuccessAlert("لین دین کامیابی سے اپ ڈیٹ ہو گیا!");
        setEditingTransaction(null);
      } else {
        await axios.post(`${API_BASE}/transactions`, {
          record_id: recordId,
          date: formData.date,
          description: formData.description,
          raqmadaigi: raqmadaigiValue,
          raqmwasolli: raqmwasolliValue,
          balance: 0 // Will be recalculated
        });

        showSuccessAlert("لین دین کامیابی سے محفوظ ہو گیا!");
      }

      setFormData({ date: "", description: "", raqmadaigi: "", raqmwasolli: "", balance: "" });
      setDescriptionSuggestion("");

      fetchRecordAndTransactions();
    } catch (error) {
      console.error("Error saving transaction:", error);
      showErrorAlert(editingTransaction ?
        "لین دین اپ ڈیٹ نہیں ہو سکا!" :
        "لین دین محفوظ نہیں ہو سکا!");
    } finally {
      setFormLoading(false);
    }
  };

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    setFormData({
      date: transaction.date || "",
      description: transaction.description || "",
      raqmadaigi: transaction.raqmadaigi === 0 ? "0" : (transaction.raqmadaigi || ""),
      raqmwasolli: transaction.raqmwasolli === 0 ? "0" : (transaction.raqmwasolli || ""),
      balance: transaction.balance || ""
    });
  };

  const handleCancelEdit = () => {
    setEditingTransaction(null);
    setFormData({ date: "", description: "", raqmadaigi: "", raqmwasolli: "", balance: "" });
    setDescriptionSuggestion("");
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "کیا آپ پراعتماد ہیں؟",
      text: "کیا آپ واقعی اس لین دین کو حذف کرنا چاہتے ہیں؟",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: "جی ہاں، حذف کریں",
      cancelButtonText: "منسوخ کریں",
      reverseButtons: true,
    });

    if (!result.isConfirmed) return;

    try {
      await axios.delete(`${API_BASE}/transactions/${id}`);
      showSuccessAlert("لین دین حذف ہو گیا!");
      fetchRecordAndTransactions();
    } catch (error) {
      console.error("Error deleting transaction:", error);
      showErrorAlert("لین دین حذف نہیں ہو سکا!");
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return moment(dateString).format('DD-MM-YYYY');
  };

  // Calculate running balance for each transaction
  const transactionsWithRunningBalance = transactions.map((transaction, index) => {
    // Sum all transactions up to current index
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
  });

  const totalRaqmwasolli = Math.round(transactions.reduce((sum, t) => sum + parseFloat(t.raqmwasolli || 0), 0));
  const totalRaqmadaigi = Math.round(transactions.reduce((sum, t) => sum + parseFloat(t.raqmadaigi || 0), 0));
  const currentBalance = totalRaqmadaigi - totalRaqmwasolli;

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">ڈیٹا لوڈ ہو رہا ہے...</p>
        </div>
      </div>
    );
  }

  if (!record) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger text-center">
          ریکارڈ نہیں ملا!
        </div>
        <button className="btn btn-secondary" onClick={() => navigate(-1)}>
          {t.back}
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-4">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <button className="btn btn-secondary" onClick={() => navigate(-1)}>
          {t.back}
        </button>
        <h2 className="text-center text-primary fw-bold mb-0">{t.title}</h2>
        <button
          className="btn btn-info fw-bold px-3"
          onClick={() => navigate('/print-report', {
            state: { record, transactions }
          })}
          disabled={transactions.length === 0}
        >
          🖨️ </button>
      </div>

      {/* Record Info */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-primary text-white fw-bold">{t.info}</div>
        <div className="card-body">
          <div className="row">
            <div className="col-md-3"><strong>{t.phone}</strong> {record?.phone}</div>
            <div className="col-md-3"><strong>{t.city}</strong> {record?.city}</div>
            <div className="col-md-3"><strong>{t.sonOf}</strong> {record?.sonoff}</div>
            <div className="col-md-3"><strong>{t.name}</strong> {record?.name}</div>
          </div>
        </div>
      </div>

      {/* Transaction Form */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-success text-white fw-bold">
          {editingTransaction ? t.editTransaction : t.addTransaction}
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-3">
                <label className="form-label fw-semibold">{t.date}</label>
                <input type="date" className="form-control text-end" name="date" value={formData.date} onChange={handleChange} required />
              </div>

              <div className="col-md-3">
                <label className="form-label fw-semibold">{t.description}</label>
                <input type="text" className="form-control text-end" name="description" value={formData.description} onChange={handleChange} placeholder="لین دین کی تفصیل" required />
                {descriptionSuggestion && (
                  <div className="mt-1">
                    <span
                      className="text-primary fw-bold text-end"
                      style={{ cursor: "pointer", fontSize: "0.9rem" }}
                      onClick={() => setFormData({ ...formData, description: descriptionSuggestion })}
                    >
                      🔽 اردو مشورہ: {descriptionSuggestion}
                    </span>
                  </div>
                )}
              </div>

              <div className="col-md-2">
                <label className="form-label fw-semibold">{t.payment}</label>
                <input
                  type="number"
                  className="form-control text-end"
                  name="raqmadaigi"
                  value={formData.raqmadaigi}
                  onChange={handleChange}
                  step="1"
                  placeholder="0"
                  disabled={formData.raqmwasolli !== "" && formData.raqmwasolli !== "0"}
                />
                <small className="text-muted">{formData.raqmwasolli && "❌ صرف ایک فیلڈ"}</small>
              </div>

              <div className="col-md-2">
                <label className="form-label fw-semibold">{t.receipt}</label>

                <input
                  type="number"
                  className="form-control text-end"
                  name="raqmwasolli"
                  value={formData.raqmwasolli}
                  onChange={handleChange}
                  step="1"
                  placeholder="0"
                  disabled={formData.raqmadaigi !== "" && formData.raqmadaigi !== "0"}
                />
                <small className="text-muted">{formData.raqmadaigi && "❌ صرف ایک فیلڈ"}</small>
              </div>

              <div className="col-md-2 d-flex align-items-end gap-2">
                <button type="submit" className="btn btn-success w-100 fw-semibold" disabled={formLoading}>
                  {formLoading ? (
                    <><span className="spinner-border spinner-border-sm me-1"></span>{editingTransaction ? 'اپ ڈیٹ...' : 'محفوظ...'}</>
                  ) : (
                    editingTransaction ? t.update : t.save
                  )}
                </button>

                {editingTransaction && (
                  <button type="button" className="btn btn-secondary" onClick={handleCancelEdit} disabled={formLoading}>
                    {t.cancel}
                  </button>
                )}
              </div>
            </div>
            <div className="row mt-2">
              <div className="col-12">
                <small className="text-info">{t.hint}</small>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="card shadow-sm">
        <div className="card-header bg-info text-white fw-bold">{t.transactionDetails}</div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <Table striped bordered hover className="mb-0 text-center" dir="rtl">
              <thead className="table-dark">
                <tr>
                  <th>{t.date}</th>
                  <th>{t.description}</th>
                  <th>{t.payment}</th>
                  <th>{t.receipt}</th>
                  <th>{t.balance}</th>
                  <th>{t.actions}</th>
                </tr>
              </thead>
              <tbody>
                {transactionsWithRunningBalance.length === 0 ? (
                  <tr><td colSpan="6" className="text-center py-4 text-muted">{t.noTransactions}</td></tr>
                ) : (
                  transactionsWithRunningBalance.map((transaction) => (
                    <tr key={transaction.id}>
                      <td>{formatDate(transaction.date)}</td>
                      <td>{transaction.description || '-'}</td>
                      <td className="text-danger fw-bold">{formatWithCommas(Math.round(transaction.raqmadaigi))}</td>
                      <td className="fw-bold">{formatWithCommas(Math.round(transaction.raqmwasolli))}</td>
                      <td className={`fw-bold ${transaction.runningBalance >= 0 ? 'text-success' : 'text-danger'}`}>
                        {formatWithCommas(transaction.runningBalance)}
                      </td>
                      <td>
                        <div className="d-flex justify-content-center gap-1">
                          {/* <button className="btn btn-sm btn-warning" onClick={() => handleEdit(transaction)}>✏️</button> */}
                          <button className="btn btn-sm btn-danger" onClick={() => handleDelete(transaction.id)}>🗑️</button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}

                {transactionsWithRunningBalance.length > 0 && (
                  <tr className="table-secondary fw-bold">
                    <td colSpan="2" className="text-end">{t.total}</td>
                    <td className="text-danger">{formatWithCommas(totalRaqmadaigi)} </td>
                    <td>{formatWithCommas(totalRaqmwasolli)}</td>
                    <td className={currentBalance >= 0 ? 'text-success' : 'text-danger'}>{formatWithCommas(currentBalance)}</td>
                    <td></td>
                  </tr>
                )}
              </tbody>
            </Table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionsPage;