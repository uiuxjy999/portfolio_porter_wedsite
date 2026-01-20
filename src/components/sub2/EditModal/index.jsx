import React from "react";
import "./style.css";

function EditModal({
  isOpen,
  onClose,
  editName,
  setEditName,
  editMsg,
  setEditMsg,
  onSave,
}) {
  if (!isOpen) return null;
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>요청 내역 수정</h3>
          <button className="close-btn" onClick={onClose}>
            <i className="xi-close"></i>
          </button>
        </div>
        <div className="edit-form">
          <div className="input-box">
            <label>상품명</label>
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
            />
          </div>
          <div className="input-box">
            <label>요청 메시지</label>
            <input
              type="text"
              value={editMsg}
              onChange={(e) => setEditMsg(e.target.value)}
            />
          </div>
          <button className="submit-reorder" onClick={onSave}>
            수정 완료
          </button>
        </div>
      </div>
    </div>
  );
}
export default EditModal;
