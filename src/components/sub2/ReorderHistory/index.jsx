import React from "react";
import "./style.css";
import iconEyes from "../../../assets/images/icon_eyes.png";

function ReorderHistory({ items, onEdit, onDelete, onNavigate }) {
  return (
    <div className="history-section">
      <p className="section-title">내가 남긴 내역</p>
      <ul className="history-list">
        {items.map((item) => (
          <li key={item.id} className="history-item">
            <div className="history-info">
              <p className="prod-name">
                상품명 : {item.name}{" "}
                <span className="view-link" onClick={onNavigate}>
                  <img src={iconEyes} alt="eyes" className="eyes-icon" />
                  유사한 제품 보기
                </span>
              </p>
              <p className="prod-msg">"{item.message}"</p>
            </div>
            <div className="history-btns">
              <button className="edit-btn" onClick={() => onEdit(item)}>
                수정
              </button>
              <button className="del-btn" onClick={() => onDelete(item.id)}>
                삭제
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default ReorderHistory;
