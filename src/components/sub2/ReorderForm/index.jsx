import React from "react";
import "./style.css";

function ReorderForm({
  product,
  message,
  setProduct,
  setMessage,
  onSearchOpen,
  onSubmit,
}) {
  return (
    <div className="reorder-form">
      <p className="form-title">리오더(재입고) 요청 게시판</p>
      <div className="input-group">
        <div className="input-box">
          <label>제품명을 검색하거나 직접 입력해주세요.</label>
          <div className="search-input">
            <input
              type="text"
              placeholder="제품명 입력 하기"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
            />
            <button className="search-trigger" onClick={onSearchOpen}>
              <i className="xi-search"></i>
            </button>
          </div>
        </div>
        <div className="input-box">
          <label>요청하실 메시지를 입력해주세요.</label>
          <input
            type="text"
            placeholder="예 : 리오더 예정일을 알 수 있을까요?"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
      </div>
      <button className="submit-reorder" onClick={onSubmit}>
        리오더 요청 등록
      </button>
    </div>
  );
}
export default ReorderForm;
