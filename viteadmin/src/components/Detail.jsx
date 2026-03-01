import React, { useState, useEffect } from "react";
import Table from "react-bootstrap/Table";
import DataEntry from "./DataEntry";
import EditRecord from "./EditRecord";
import Swal from 'sweetalert2';
import './component.css'
import BASE_URL from '../config/baseurl';

const Detail = () => {
  // State Management
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [editRecord, setEditRecord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(5);

  // Search State
  const [searchTerm, setSearchTerm] = useState("");
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [showSearchBar, setShowSearchBar] = useState(false);

  const API_BASE = BASE_URL;

  // ==================== SWEETALERT HELPERS ====================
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

  const showConfirmDialog = (title, text, confirmButtonText = "جی ہاں", cancelButtonText = "نہیں") => {
    return Swal.fire({
      title: title,
      text: text,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: confirmButtonText,
      cancelButtonText: cancelButtonText,
      reverseButtons: true,
    });
  };

  // ==================== CRUD OPERATIONS ====================

  // READ - Fetch all records
  const fetchRecords = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/records`);

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const records = await response.json();
      setData(records);
      setFilteredData(records);
    } catch (error) {
      console.error("Error fetching records:", error);
      showErrorAlert("ڈیٹا لوڈ کرنے میں خرابی! براہ کرم دوبارہ کوشش کریں۔");
    } finally {
      setLoading(false);
    }
  };

  // CREATE / UPDATE - Add or update a record
  const handleSave = async (record) => {
    setSaving(true);
    try {
      const isUpdate = !!record.id;
      const url = isUpdate
        ? `${API_BASE}/records/${record.id}`
        : `${API_BASE}/records`;
      const method = isUpdate ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(record),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Network response was not ok');
      }

      const result = await response.json();
      await fetchRecords();

      return result;
    } catch (error) {
      console.error("Error saving record:", error);
      throw error;
    } finally {
      setSaving(false);
    }
  };

  // DELETE - Remove a record
  const handleDelete = async (id) => {
    const result = await showConfirmDialog(
      "کیا آپ پراعتماد ہیں؟",
      "کیا آپ واقعی اس ریکارڈ کو حذف کرنا چاہتے ہیں؟ یہ عمل واپس نہیں ہو سکتا!",
      "جی ہاں، حذف کریں",
      "منسوخ کریں"
    );

    if (!result.isConfirmed) return;

    try {
      const response = await fetch(`${API_BASE}/records/${id}`, {
        method: 'DELETE',
      });

      const responseData = await response.json();
      showSuccessAlert(responseData.message || "ریکارڈ کامیابی سے حذف کر دیا گیا!");

      await fetchRecords();

      // Adjust pagination if current page becomes empty
      const displayData = isSearchActive ? filteredData : data;
      const updatedData = displayData.filter(item => item.id !== id);
      const totalPagesAfterDelete = Math.ceil(updatedData.length / recordsPerPage);
      if (currentPage > totalPagesAfterDelete && totalPagesAfterDelete > 0) {
        setCurrentPage(totalPagesAfterDelete);
      }
    } catch (error) {
      console.error("Error deleting record:", error);
      showErrorAlert("ریکارڈ حذف کرنے میں خرابی! براہ کرم دوبارہ کوشش کریں۔");
    }
  };

  // ==================== SEARCH FUNCTIONALITY ====================

  const handleSearch = () => {
    if (!searchTerm.trim()) {
      showErrorAlert("براہ کرم تلاش کی شرط درج کریں!");
      return;
    }

    const filtered = data.filter(record => {
      const search = searchTerm.toLowerCase().trim();

      const nameMatch = record.name.toLowerCase().includes(search);
      const cityMatch = record.city.toLowerCase().includes(search);
      const phoneMatch = record.phone.includes(searchTerm.trim());

      return nameMatch || cityMatch || phoneMatch;
    });

    setFilteredData(filtered);
    setIsSearchActive(true);
    setCurrentPage(1);

    if (filtered.length === 0) {
      showErrorAlert("کوئی ریکارڈ نہیں ملا!");
    } else {
      showSuccessAlert(`${filtered.length} ریکارڈز ملے!`);
    }
  };

  const handleClearSearch = () => {
    setSearchTerm("");
    setFilteredData(data);
    setIsSearchActive(false);
    setCurrentPage(1);
  };

  const toggleSearchBar = () => {
    setShowSearchBar(!showSearchBar);
    if (showSearchBar && isSearchActive) {
      handleClearSearch();
    }
  };

  // ==================== PRINT FUNCTIONALITY ====================

  const handlePrint = () => {
    const dataToDisplay = isSearchActive ? filteredData : data;

    if (dataToDisplay.length === 0) {
      showErrorAlert("پرنٹ کرنے کے لیے کوئی ریکارڈ نہیں!");
      return;
    }

    // Store data in sessionStorage for PrintDetail component
    sessionStorage.setItem('printData', JSON.stringify(dataToDisplay));

    // Open print page in new window/tab
    window.open('/printdetail', '_blank');
  };

  // ==================== EVENT HANDLERS ====================

  const handleEdit = (record) => {
    setEditRecord(record);
  };

  const handleEditComplete = async () => {
    setEditRecord(null);
    await fetchRecords(); // Refresh records after edit
  };

  const handleViewTransactions = (record) => {
    window.location.href = `/transactions/${record.id}`;
    // Or with React Router: navigate(`/transactions/${record.id}`)
  };

  // Handle Enter key press in search input
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  // ==================== PAGINATION HELPERS ====================

  const displayData = isSearchActive ? filteredData : data;
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = displayData.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.ceil(displayData.length / recordsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleRecordsPerPageChange = (e) => {
    setRecordsPerPage(parseInt(e.target.value));
    setCurrentPage(1);
  };

  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxPagesToShow = 5;

    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pageNumbers.push(1, 2, 3, 4, '...', totalPages);
      } else if (currentPage >= totalPages - 2) {
        pageNumbers.push(1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pageNumbers.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
      }
    }

    return pageNumbers;
  };

  // ==================== LIFECYCLE ====================

  useEffect(() => {
    fetchRecords();
  }, []);

  // ==================== RENDER ====================

  return (
    <div className="container mt-4">


      <h2 className="text-center mb-4 text-primary fw-bold">Index / فہرست</h2>

      <div className="mb-3 text-end">
        <DataEntry
          onSave={handleSave}
          loading={saving}
        />
      </div>

      {/* Edit Modal */}
      {editRecord && (
        <EditRecord
          record={editRecord}
          onSave={handleSave}
          onClose={handleEditComplete}
          loading={saving}
        />
      )}

      {/* Search Toggle Button and Action Buttons */}
      <div className="mb-3">
        <div className="action-buttons-row">
          <button
            className="btn btn-primary btn-animated search-toggle-btn px-4"
            onClick={toggleSearchBar}
            disabled={loading}
          >
            {showSearchBar ? '🔼 تلاش بند کریں' : '🔽 تلاش کھولیں'}
          </button>

          <button
            className="btn btn-success btn-animated px-4"
            onClick={handlePrint}
            disabled={loading || displayData.length === 0}
          >
            🖨️ پرنٹ کریں
          </button>
        </div>
      </div>

      {/* Animated Search Section */}
      <div className={`search-collapse ${showSearchBar ? 'show' : 'hide'}`}>
        <div className="search-bar-container">
          <div className="row" dir="rtl">

            <div className="search-input-wrapper">
              <input
                type="text"
                className="form-control form-control-lg"
                placeholder="تلاش کریں... (نام، شہر، یا فون نمبر)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={loading}
              />
              <span className="search-icon">🔍</span>
            </div>
          </div>

          <div className="d-flex justify-content-center gap-2 mt-3">
            <button
              className="btn btn-primary btn-animated px-5 fw-bold"
              onClick={handleSearch}
              disabled={loading}
            >
              تلاش کریں
            </button>

            {isSearchActive && (
              <button
                className="btn btn-outline-light btn-animated px-4"
                onClick={handleClearSearch}
                disabled={loading}
              >
                ❌ صاف کریں
              </button>
            )}
          </div>

          {isSearchActive && (
            <div className="alert alert-light mt-3 mb-0 text-center fw-bold" role="alert">
              📊 تلاش کے نتائج: {filteredData.length} ریکارڈز ملے
            </div>
          )}
        </div>
      </div>

      {/* Records Per Page Selector */}
      <div className="row mb-3" dir="rtl">
        <div className="col-md-6">
          <div className="d-flex align-items-center justify-content-start">
            <label className="form-label me-2 mb-0 fw-semibold">ریکارڈز فی صفحہ:</label>
            <select
              className="form-select form-select-sm w-auto"
              value={recordsPerPage}
              onChange={handleRecordsPerPageChange}
            >
              <option value={3}>3</option>
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={15}>15</option>
              <option value={20}>20</option>
            </select>
          </div>
        </div>
        <div className="col-md-6 text-start">
          <div className="text-muted">
            <small>
              دکھا رہے ہیں {indexOfFirstRecord + 1} سے {Math.min(indexOfLastRecord, displayData.length)} کل {displayData.length} ریکارڈز میں سے
            </small>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">لوڈ ہو رہا ہے...</span>
          </div>
          <p className="mt-2">ڈیٹا لوڈ ہو رہا ہے...</p>
        </div>
      ) : (
        <>
          {/* Data Table */}
          <Table
            striped
            bordered
            hover
            responsive
            className="text-center shadow-sm"
            dir="rtl"
          >
            <thead className="table-dark">
              <tr>
                <th>نمبر شمار</th>
                <th>نام</th>
                <th>ولدیت</th>
                <th>شہر</th>
                <th>فون نمبر</th>
                <th>عمل</th>
              </tr>
            </thead>

            <tbody>
              {currentRecords.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-muted">
                    📝 کوئی ریکارڈ نہیں ملا۔ {isSearchActive ? "تلاش کی شرائط تبدیل کریں!" : "نیا ریکارڈ شامل کریں!"}
                  </td>
                </tr>
              ) : (
                currentRecords.map((item, index) => (
                  <tr key={item.id}>
                    <td className="fw-bold">{indexOfFirstRecord + index + 1}</td>
                    <td>{item.name}</td>
                    <td>{item.sonoff}</td>
                    <td>{item.city}</td>
                    <td dir="ltr">{item.phone}</td>
                    <td>
                      <div className="d-flex justify-content-center gap-2 flex-wrap">
                        <button
                          className="btn btn-sm btn-info text-white"
                          onClick={() => handleViewTransactions(item)}
                          disabled={saving}
                          title="تفصیل دیکھیں"
                        >
                          📊
                        </button>
                        <button
                          className="btn btn-sm btn-warning"
                          onClick={() => handleEdit(item)}
                          disabled={saving}
                          title="تدوین کریں"
                        >
                          ✏️
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(item.id)}
                          disabled={saving}
                          title="حذف کریں"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <nav aria-label="Page navigation" dir="rtl">
              <ul className="pagination justify-content-center">
                <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                  <button
                    className="page-link"
                    onClick={prevPage}
                    disabled={currentPage === 1}
                  >
                    <span aria-hidden="true">&raquo;</span>
                    <span className="visually-hidden">پچھلا</span>
                  </button>
                </li>

                {getPageNumbers().map((number, index) => (
                  <li
                    key={index}
                    className={`page-item ${number === currentPage ? 'active' : ''} ${number === '...' ? 'disabled' : ''}`}
                  >
                    {number === '...' ? (
                      <span className="page-link">...</span>
                    ) : (
                      <button
                        className="page-link"
                        onClick={() => paginate(number)}
                      >
                        {number}
                      </button>
                    )}
                  </li>
                ))}

                <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                  <button
                    className="page-link"
                    onClick={nextPage}
                    disabled={currentPage === totalPages}
                  >
                    <span aria-hidden="true">&laquo;</span>
                    <span className="visually-hidden">اگلا</span>
                  </button>
                </li>
              </ul>
            </nav>
          )}

          {/* Page Info */}
          {displayData.length > 0 && (
            <div className="text-center mt-3">
              <p className="text-muted">
                صفحہ {currentPage} از {totalPages} | کل ریکارڈز: {displayData.length}
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Detail;