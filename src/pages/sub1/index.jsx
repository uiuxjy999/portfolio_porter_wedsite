import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./style.css";

import item1 from "../../assets/images/sub1_item_01.jpg";
import item2 from "../../assets/images/sub1_item_02.jpg";
import item3 from "../../assets/images/sub1_item_03.jpg";
import item4 from "../../assets/images/sub1_item_04.jpg";
import item5 from "../../assets/images/sub1_item_05.jpg";
import item6 from "../../assets/images/sub1_item_06.jpg";
import item7 from "../../assets/images/sub1_item_07.jpg";
import item8 from "../../assets/images/sub1_item_08.jpg";
import item9 from "../../assets/images/sub1_item_09.jpg";
import item10 from "../../assets/images/sub1_item_10.jpg";
import item11 from "../../assets/images/sub1_item_11.jpg";
import item12 from "../../assets/images/sub1_item_12.jpg";

import CategoryMenu from "../../components/sub1/CategoryMenu";
import ProductItem from "../../components/sub1/ProductItem";
import StockModal from "../../components/sub1/StockModal";
import ProductGuide from "../../components/sub1/ProductGuide";

function Sub1({ addToCart, addToLike }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(true);
  const [priceRange, setPriceRange] = useState(300000);
  const [activeCategory, setActiveCategory] = useState("All");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState("베스트");

  const [isOptionOpen, setIsOptionOpen] = useState(false);
  const [isReorderOpen, setIsReorderOpen] = useState(false);
  const [isPushOpen, setIsPushOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [likedItems, setLikedItems] = useState({});
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const categories = [
    { name: "All", sub: ["All Items", "New Items"] },
    { name: "Brand", sub: ["PORTER", "POTR", "LUGGAGE LABEL"] },
    { name: "Signature", sub: ["Helmet bag"] },
    {
      name: "Daily Use",
      sub: [
        "Shoulder bag",
        "Messenger Bag",
        "Sling shoulder Bag",
        "Sacoche",
        "Tote bag",
      ],
    },
    {
      name: "Work",
      sub: [
        "Briefcase",
        "Overnight Briefcase",
        "3way Briefcase",
        "Laptop Case",
        "Document Cases",
      ],
    },
    { name: "Travel", sub: ["Duffle bag", "Garment bags", "Bonsac"] },
    { name: "Carry", sub: ["Backpack", "Daypack"] },
    {
      name: "Compact",
      sub: ["Waist bag", "Hip bag", "Clutch bag", "Hand bag", "Drawstring Bag"],
    },
    {
      name: "Small Leather",
      sub: ["Wallet", "Long Wallet", "Money Clip", "Coin", "Pouch"],
    },
    {
      name: "Accessories",
      sub: [
        "Card Case",
        "Key Accessories",
        "Passport Case",
        "Pencil case",
        "Luggage Tags",
        "Tech Accessories",
        "Travel Organizer",
        "Strap",
      ],
    },
    { name: "Other", sub: ["Gift Wrapping", "Wear", "Shoes", "Sundry goods"] },
  ];

  const products = [
    {
      id: 1,
      img: item1,
      name: "TANKER HELMET BAG",
      price: 678000,
      soldOut: false,
    },
    {
      id: 2,
      img: item2,
      name: "TANKER DUFFLE BAG",
      price: 1008000,
      soldOut: false,
    },
    {
      id: 3,
      img: item3,
      name: "HEAT SHOULDER BAG",
      price: 478000,
      soldOut: false,
    },
    { id: 4, img: item4, name: "HEAT TOTE BAG", price: 598000, soldOut: false },
    {
      id: 5,
      img: item5,
      name: "SMOKY SHOULDER BAG",
      price: 448000,
      soldOut: false,
    },
    {
      id: 6,
      img: item6,
      name: "SMOKY 2WAY TOTE BAG(S)",
      price: 478000,
      soldOut: false,
    },
    { id: 7, img: item7, name: "FORCE DAYPACK", price: 798000, soldOut: false },
    {
      id: 8,
      img: item8,
      name: "FORCE SHOULDER BAG",
      price: 438000,
      soldOut: false,
    },
    {
      id: 9,
      img: item9,
      name: "UNION RUCKSACK",
      price: 348000,
      soldOut: false,
    },
    {
      id: 10,
      img: item10,
      name: "LIFT SHOULDER BAG",
      price: 518000,
      soldOut: false,
    },
    {
      id: 11,
      img: item11,
      name: "FLASH SHOULDER BAG",
      price: 358000,
      soldOut: true,
    },
    {
      id: 12,
      img: item12,
      name: "HYBRID 2WAY BRIEFCASE(S)",
      price: 738000,
      soldOut: true,
    },
  ];

  const sortOptions = [
    "신상품",
    "베스트",
    "우수 평점 순",
    "낮은 가격 순",
    "높은 가격 순",
  ];

  const getSortedProducts = () => {
    let sorted = [...products];
    if (selectedSort === "낮은 가격 순")
      sorted.sort((a, b) => a.price - b.price);
    else if (selectedSort === "높은 가격 순")
      sorted.sort((a, b) => b.price - a.price);
    else if (selectedSort === "신상품") sorted.sort((a, b) => b.id - a.id);
    else sorted.sort((a, b) => a.id - b.id);
    return sorted;
  };

  const sortedProducts = getSortedProducts();

  return (
    <div className="sub1-page">
      <div className="inner">
        <h2 className="page-title">PRODUCT</h2>
        <div
          className={`product-container ${isOpen ? "menu-open" : "menu-close"}`}
        >
          <CategoryMenu
            isOpen={isOpen}
            toggleMenu={() => setIsOpen(!isOpen)}
            categories={categories}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
          />
          <main className="product-content">
            <div className="product-header">
              <p>12 ITEMS</p>
              <div className="sort-container">
                <div
                  className="sort-box"
                  onClick={() => setIsSortOpen(!isSortOpen)}
                >
                  <span>{selectedSort}</span>
                  <i className={`xi-angle-${isSortOpen ? "up" : "down"}`}></i>
                </div>
                {isSortOpen && (
                  <ul className="sort-list">
                    {sortOptions.map((opt) => (
                      <li
                        key={opt}
                        onClick={() => {
                          setSelectedSort(opt);
                          setIsSortOpen(false);
                        }}
                      >
                        {opt}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <ul className={`product-grid ${isOpen ? "grid-3" : "grid-4"}`}>
              {sortedProducts.map((product) => (
                <ProductItem
                  key={product.id}
                  product={product}
                  likedItems={likedItems}
                  onLikeClick={(id) => {
                    const isLiked = !likedItems[id];
                    setLikedItems((prev) => ({ ...prev, [id]: isLiked }));
                    addToLike(isLiked);
                  }}
                  onOptionOpen={(p) => {
                    setSelectedProduct(p);
                    setQuantity(1);
                    setIsOptionOpen(true);
                  }}
                  onReorderOpen={(p) => {
                    setSelectedProduct(p);
                    setIsReorderOpen(true);
                  }}
                />
              ))}
            </ul>
            <ProductGuide
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
            />
          </main>
        </div>
      </div>

      <StockModal
        isOptionOpen={isOptionOpen}
        isReorderOpen={isReorderOpen}
        isPushOpen={isPushOpen}
        selectedProduct={selectedProduct}
        quantity={quantity}
        setQuantity={setQuantity}
        onClose={() => {
          setIsOptionOpen(false);
          setIsReorderOpen(false);
          setIsPushOpen(false);
        }}
        onAddToCart={() => {
          addToCart(quantity);
          setIsOptionOpen(false);
        }}
        onSimpleReorder={() => {
          setIsReorderOpen(false);
          setIsPushOpen(true);
        }}
      />
    </div>
  );
}

export default Sub1;
