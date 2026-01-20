import React from "react";
import { useNavigate } from "react-router-dom";
import "./style.css";

function StockModal({
  isOptionOpen,
  isReorderOpen,
  isPushOpen,
  selectedProduct,
  quantity,
  setQuantity,
  onClose,
  onAddToCart,
  onSimpleReorder,
}) {
  const navigate = useNavigate();
  if (!isOptionOpen && !isReorderOpen && !isPushOpen) return null;

  return (
    <div className="modal-overlay">
      {/* 옵션 담기 팝업 */}
      {isOptionOpen && selectedProduct && (
        <div className="option-popup">
          <div className="popup-header">
            <h3>옵션 담기</h3>
            <button className="close-btn" onClick={onClose}>
              <i className="xi-close"></i>
            </button>
          </div>
          <div className="popup-body">
            <div className="option-row">
              <label>색상 / 사이즈</label>
              <select>
                <option>옵션 선택</option>
                <option>BLACK / FREE</option>
                <option>KHAKI / FREE</option>
                <option>NAVY / FREE</option>
              </select>
            </div>
            <div className="option-row">
              <label>수량</label>
              <div className="qty-box">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                  -
                </button>
                <input type="text" value={quantity} readOnly />
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>
            <div className="total-row">
              <span>Total</span>
              <span className="total-price">
                ₩{(selectedProduct.price * quantity).toLocaleString()}
              </span>
            </div>
          </div>
          <div className="popup-footer">
            <button className="cart-btn" onClick={onAddToCart}>
              장바구니
            </button>
            <button className="buy-btn">바로 구매</button>
          </div>
        </div>
      )}

      {/* 리오더 요청 팝업 */}
      {isReorderOpen && selectedProduct && (
        <div className="option-popup reorder-popup">
          <div className="popup-header">
            <h3>리오더 요청</h3>
            <button className="close-btn" onClick={onClose}>
              <i className="xi-close"></i>
            </button>
          </div>
          <div className="popup-body">
            <div className="reorder-info">
              <p className="product-name-label">{selectedProduct.name}</p>
              <p className="waiting-count">
                현재 <strong>12명</strong>이 재입고를 기다리고 있습니다.
              </p>
            </div>
          </div>
          <div className="popup-footer vertical">
            <button className="buy-btn" onClick={onSimpleReorder}>
              리오더 요청 동참하기
            </button>
            <button
              className="cart-btn"
              onClick={() => navigate("/sub2?tab=reorder")}
            >
              자세히 문의하기
            </button>
          </div>
        </div>
      )}

      {/* 안내 알림 팝업 */}
      {isPushOpen && (
        <div className="option-popup reorder-popup">
          <div className="popup-header">
            <h3>안내</h3>
            <button className="close-btn" onClick={onClose}>
              <i className="xi-close"></i>
            </button>
          </div>
          <div className="popup-body">
            <div className="reorder-info">
              <p className="waiting-count">
                요청이 데이터에 반영되었습니다.
                <br />
                상세 요청 및 알림 수신은 로그인이 필요합니다.
              </p>
            </div>
          </div>
          <div className="popup-footer vertical">
            <button
              className="buy-btn"
              onClick={() => navigate("/sub2?tab=reorder")}
            >
              로그인 및 상세 요청
            </button>
            <button className="cart-btn" onClick={onClose}>
              확인 및 닫기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default StockModal;
