import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./style.css";

import item1 from "../../assets/images/sub1_item_01.jpg";
import item2 from "../../assets/images/sub1_item_02.jpg";
import item3 from "../../assets/images/sub1_item_03.jpg";
import item4 from "../../assets/images/sub1_item_04.jpg";
import item11 from "../../assets/images/sub1_item_11.jpg";
import item12 from "../../assets/images/sub1_item_12.jpg";

import iconCart from "../../assets/images/icon_cart.png";
import iconHeart from "../../assets/images/icon_heart.png";
import iconSeen from "../../assets/images/icon_seen.png";
import iconRestock from "../../assets/images/icon_restock.png";

import ProductList from "../../components/sub2/ProductList";
import ReorderForm from "../../components/sub2/ReorderForm";
import ReorderHistory from "../../components/sub2/ReorderHistory";
import SearchModal from "../../components/sub2/SearchModal";
import EditModal from "../../components/sub2/EditModal";

function Sub2() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState("cart");
  const [checkedItems, setCheckedItems] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [reorderProduct, setReorderProduct] = useState("");
  const [reorderMessage, setReorderMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [editingItem, setEditingItem] = useState(null);
  const [editName, setEditName] = useState("");
  const [editMsg, setEditMsg] = useState("");

  const productList = [
    { id: 1, name: "TANKER HELMET BAG", img: item1 },
    { id: 2, name: "TANKER DUFFLE BAG", img: item2 },
    { id: 3, name: "HEAT SHOULDER BAG", img: item3 },
    { id: 4, name: "HEAT TOTE BAG", img: item4 },
    { id: 11, name: "FLASH SHOULDER BAG", img: item11 },
    { id: 12, name: "HYBRID 2WAY BRIEFCASE(S)", img: item12 },
  ];

  const filteredProducts = productList.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      img: item1,
      name: "TANKER HELMET BAG",
      option: "BLACK / FREE",
      price: 678000,
      qty: 1,
      soldOut: false,
    },
    {
      id: 3,
      img: item3,
      name: "HEAT SHOULDER BAG",
      option: "BLACK / FREE",
      price: 478000,
      qty: 1,
      soldOut: false,
    },
    {
      id: 11,
      img: item11,
      name: "FLASH SHOULDER BAG",
      option: "BLACK / FREE",
      price: 358000,
      qty: 1,
      soldOut: true,
    },
    {
      id: 12,
      img: item12,
      name: "HYBRID 2WAY BRIEFCASE(S)",
      option: "NAVY / FREE",
      price: 738000,
      qty: 1,
      soldOut: true,
    },
  ]);

  const [wishItems, setWishItems] = useState([
    {
      id: 5,
      img: item1,
      name: "SMOKY SHOULDER BAG",
      option: "GRAY / FREE",
      price: 448000,
      qty: 1,
      soldOut: false,
    },
    {
      id: 6,
      img: item2,
      name: "SMOKY 2WAY TOTE BAG",
      option: "BLACK / FREE",
      price: 478000,
      qty: 1,
      soldOut: false,
    },
    {
      id: 7,
      img: item3,
      name: "FORCE DAYPACK",
      option: "KHAKI / FREE",
      price: 798000,
      qty: 1,
      soldOut: false,
    },
  ]);

  const [recentItems, setRecentItems] = useState([
    {
      id: 8,
      img: item11,
      name: "FLASH SHOULDER BAG",
      option: "BLACK / FREE",
      price: 358000,
      qty: 1,
      soldOut: true,
    },
    {
      id: 9,
      img: item1,
      name: "UNION RUCKSACK",
      option: "BLACK / FREE",
      price: 348000,
      qty: 1,
      soldOut: false,
    },
  ]);

  const [reorderItems, setReorderItems] = useState([
    {
      id: 10,
      name: "리프트 데이팩",
      message:
        "블랙 컬러만 재고가 있던데, 카키색은 언제 들어오는지 알 수 있을까요?",
    },
    {
      id: 11,
      name: "탱커 2웨이 브리프케이스",
      message: "같은 라인업 작은 사이즈는 없나요?",
    },
  ]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tab = params.get("tab");
    if (tab) {
      setActiveTab(tab);
      setCheckedItems([]);
      window.scrollTo(0, 0);
    }
  }, [location]);

  const getCurrentItems = () => {
    if (activeTab === "cart") return cartItems;
    if (activeTab === "wish") return wishItems;
    if (activeTab === "recent") return recentItems;
    return [];
  };

  const currentItems = getCurrentItems();

  const updateQty = (id, delta) => {
    const updateFn = (items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, qty: Math.max(1, (item.qty || 1) + delta) }
          : item,
      );
    if (activeTab === "cart") setCartItems(updateFn(cartItems));
    if (activeTab === "wish") setWishItems(updateFn(wishItems));
    if (activeTab === "recent") setRecentItems(updateFn(recentItems));
  };

  const deleteSoldOut = () => {
    if (window.confirm("품절된 상품을 삭제하시겠습니까?")) {
      const filterFn = (items) => items.filter((item) => !item.soldOut);
      if (activeTab === "cart") setCartItems((prev) => filterFn(prev));
      if (activeTab === "wish") setWishItems((prev) => filterFn(prev));
      if (activeTab === "recent") setRecentItems((prev) => filterFn(prev));
      setCheckedItems([]);
    }
  };

  const handleDeleteSelected = () => {
    if (checkedItems.length === 0) return alert("선택된 상품이 없습니다.");
    if (window.confirm("선택한 상품을 삭제하시겠습니까?")) {
      const filterFn = (items) =>
        items.filter((item) => !checkedItems.includes(item.id));
      if (activeTab === "cart") setCartItems(filterFn(cartItems));
      if (activeTab === "wish") setWishItems(filterFn(wishItems));
      if (activeTab === "recent") setRecentItems(filterFn(recentItems));
      setCheckedItems([]);
    }
  };

  const handleActionSelected = () => {
    if (checkedItems.length === 0) return alert("선택된 상품이 없습니다.");
    if (activeTab === "cart") {
      if (window.confirm("선택한 상품을 구매하시겠습니까?"))
        alert("구매가 완료되었습니다.");
    } else {
      if (window.confirm("선택한 상품을 장바구니로 이동하시겠습니까?")) {
        const itemsToMove = currentItems
          .filter((item) => checkedItems.includes(item.id))
          .map((item) => ({ ...item, qty: 1 }));
        setCartItems((prev) => [...prev, ...itemsToMove]);
        const filterFn = (items) =>
          items.filter((item) => !checkedItems.includes(item.id));
        if (activeTab === "wish") setWishItems((prev) => filterFn(prev));
        if (activeTab === "recent") setRecentItems((prev) => filterFn(prev));
        setCheckedItems([]);
        alert("장바구니로 이동되었습니다.");
      }
    }
  };

  const handleAddReorder = () => {
    if (!reorderProduct || !reorderMessage)
      return alert("제품명과 메시지를 입력해주세요.");
    const newItem = {
      id: Date.now(),
      name: reorderProduct,
      message: reorderMessage,
    };
    setReorderItems([newItem, ...reorderItems]);
    setReorderProduct("");
    setReorderMessage("");
    alert("리오더 요청이 등록되었습니다.");
  };

  const handleSaveEdit = () => {
    if (!editName || !editMsg) return alert("내용을 입력해주세요.");
    setReorderItems(
      reorderItems.map((item) =>
        item.id === editingItem.id
          ? { ...item, name: editName, message: editMsg }
          : item,
      ),
    );
    setIsEditModalOpen(false);
    alert("수정이 완료되었습니다.");
  };

  const totalProductPrice = currentItems.reduce(
    (acc, item) => acc + item.price * (item.qty || 1),
    0,
  );

  return (
    <div className="sub2-page">
      <div className="inner">
        <div className="page-header">
          <h2 className="main-title">MY PORTER SPACE</h2>
          <div className="title-line"></div>
        </div>

        <div className="space-container">
          <aside className={`space-sidebar ${activeTab}-tab`}>
            <ul>
              <li
                className={activeTab === "cart" ? "active" : ""}
                onClick={() => navigate("/sub2?tab=cart")}
              >
                <img src={iconCart} alt="CART" className="menu-icon" /> 장바구니
              </li>
              <li
                className={activeTab === "wish" ? "active" : ""}
                onClick={() => navigate("/sub2?tab=wish")}
              >
                <img src={iconHeart} alt="LIKE" className="menu-icon" />{" "}
                위시리스트
              </li>
              <li
                className={activeTab === "recent" ? "active" : ""}
                onClick={() => navigate("/sub2?tab=recent")}
              >
                <img src={iconSeen} alt="SEEN" className="menu-icon" /> 최근 본
                제품
              </li>
              <li
                className={activeTab === "reorder" ? "active" : ""}
                onClick={() => navigate("/sub2?tab=reorder")}
              >
                <img src={iconRestock} alt="REORDER" className="menu-icon" />{" "}
                리오더 요청
              </li>
            </ul>
          </aside>

          <main className="space-content">
            <h3 className="tab-title">
              {activeTab === "reorder"
                ? "리오더 요청"
                : activeTab === "cart"
                  ? "장바구니"
                  : activeTab === "wish"
                    ? "위시리스트"
                    : "최근 본 제품"}
            </h3>

            {activeTab === "reorder" ? (
              <div className="tab-content reorder-view">
                <ReorderForm
                  product={reorderProduct}
                  message={reorderMessage}
                  setProduct={setReorderProduct}
                  setMessage={setReorderMessage}
                  onSearchOpen={() => setIsModalOpen(true)}
                  onSubmit={handleAddReorder}
                />
                <ReorderHistory
                  items={reorderItems}
                  onEdit={(item) => {
                    setEditingItem(item);
                    setEditName(item.name);
                    setEditMsg(item.message);
                    setIsEditModalOpen(true);
                  }}
                  onDelete={(id) => {
                    if (window.confirm("삭제하시겠습니까?"))
                      setReorderItems((prev) =>
                        prev.filter((i) => i.id !== id),
                      );
                  }}
                  onNavigate={() => navigate("/sub1")}
                />
                <SearchModal
                  isOpen={isModalOpen}
                  onClose={() => setIsModalOpen(false)}
                  searchTerm={searchTerm}
                  setSearchTerm={setSearchTerm}
                  filteredProducts={filteredProducts}
                  onSelect={(name) => {
                    setReorderProduct(name);
                    setIsModalOpen(false);
                    setSearchTerm("");
                  }}
                />
                <EditModal
                  isOpen={isEditModalOpen}
                  onClose={() => setIsEditModalOpen(false)}
                  editName={editName}
                  setEditName={setEditName}
                  editMsg={editMsg}
                  setEditMsg={setEditMsg}
                  onSave={handleSaveEdit}
                />
              </div>
            ) : (
              <ProductList
                activeTab={activeTab}
                items={currentItems}
                checkedItems={checkedItems}
                onCheck={(id) =>
                  setCheckedItems((prev) =>
                    prev.includes(id)
                      ? prev.filter((i) => i !== id)
                      : [...prev, id],
                  )
                }
                onAllCheck={() =>
                  setCheckedItems(
                    checkedItems.length === currentItems.length
                      ? []
                      : currentItems.map((i) => i.id),
                  )
                }
                onDeleteSoldOut={deleteSoldOut}
                onQtyUpdate={updateQty}
                totalPrice={totalProductPrice}
                onDeleteSelected={handleDeleteSelected}
                onBuyAll={() => {
                  if (window.confirm("모두 구매하시겠습니까?"))
                    alert("구매가 완료되었습니다.");
                }}
                onActionSelected={handleActionSelected}
              />
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default Sub2;
