import React from "react";
import "./style.css";

function ProductList({
  activeTab,
  items,
  checkedItems,
  onCheck,
  onAllCheck,
  onDeleteSoldOut,
  onQtyUpdate,
  totalPrice,
  onDeleteSelected,
  onBuyAll,
  onActionSelected,
}) {
  return (
    <div className="tab-content list-view">
      <div className="list-header">
        <div className="header-left">
          <input
            type="checkbox"
            id="all-check"
            checked={items.length > 0 && checkedItems.length === items.length}
            onChange={onAllCheck}
          />
          <label htmlFor="all-check">전체선택</label>
        </div>
        <button className="del-soldout" onClick={onDeleteSoldOut}>
          품절상품 삭제
        </button>
      </div>
      <table className="product-table">
        <thead>
          <tr>
            <th>선택</th>
            <th>상품정보</th>
            <th>주문수량</th>
            <th>상품금액</th>
            <th>주문금액</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className={item.soldOut ? "sold-out-row" : ""}>
              <td>
                <input
                  type="checkbox"
                  checked={checkedItems.includes(item.id)}
                  onChange={() => onCheck(item.id)}
                  disabled={item.soldOut}
                />
              </td>
              <td className="prod-info">
                <div className="img-wrap">
                  <img src={item.img} alt={item.name} />
                  {item.soldOut && (
                    <div className="out-of-stock-overlay">OUT OF STOCK</div>
                  )}
                </div>
                <div>
                  <p className="p-name">{item.name}</p>
                  <p className="p-opt">{item.option}</p>
                  <p className="p-size">FREE</p>
                </div>
              </td>
              <td>
                <div className="table-qty">
                  <button
                    onClick={() => onQtyUpdate(item.id, -1)}
                    disabled={item.soldOut}
                  >
                    -
                  </button>
                  <input type="text" value={item.qty || 1} readOnly />
                  <button
                    onClick={() => onQtyUpdate(item.id, 1)}
                    disabled={item.soldOut}
                  >
                    +
                  </button>
                  <button className="change-btn" disabled={item.soldOut}>
                    변경
                  </button>
                </div>
              </td>
              <td className="p-price">{item.price.toLocaleString()}원</td>
              <td className="p-total">
                {((item.qty || 1) * item.price).toLocaleString()}원
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="calc-box">
        <div className="calc-row">
          <span>상품합계 : {totalPrice.toLocaleString()}원</span>
          <span>+</span>
          <span>배송비 : 0원</span>
          <span className="final-total">
            = 총 결제금액 : {totalPrice.toLocaleString()}원
          </span>
        </div>
      </div>
      <div className="list-footer-btns">
        <button className="white-btn" onClick={onDeleteSelected}>
          선택상품 삭제하기
        </button>
        <button className="orange-btn" onClick={onBuyAll}>
          모든상품 구매하기
        </button>
        <button className="black-btn" onClick={onActionSelected}>
          {activeTab === "cart"
            ? "선택상품 구매하기"
            : "선택상품 장바구니로 이동"}
        </button>
      </div>
    </div>
  );
}
export default ProductList;
