import React from "react";
import { useDispatch, useSelector } from "react-redux";
import "./Basket.scss";
import {
  decreaseQuantity,
  deleteProduct,
  increaseQuantity,
  purchaseAll,
} from "../../Redux/productsSlice";
import { FaDeleteLeft } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const Basket = () => {
  const { basket } = useSelector((s) => s.productsApp);
  const dispatch = useDispatch();
  const navigate = useNavigate(); 

  const total = basket.reduce((acc, el) => acc + el.price * el.quantity, 0);

  const handleDelete = (item) => {
    dispatch(deleteProduct(item));
  };

  const increaseQty = (el) => {
    dispatch(increaseQuantity(el));
  };

  const decreaseQty = (el) => {
    dispatch(decreaseQuantity(el));
  };

  const handlePurchase = () => {
    if (basket.length === 0) {
      alert("Корзина пуста!");
    } else {
      navigate("/myOders"); 
    }
  };

  return (
    <div id="basket">
      <div className="container">
        <h2 className="basket__title">Basket</h2>
        {basket.length === 0 ? (
          <center>
            <img
              src={`https://www.dahuadubai.me/image/catalog/noproduct.png`}
              alt="img"
              width={500}
            />
          </center>
        ) : (
          <div className="basket__items">
            {basket.map((el, idx) => (
              <div className="basket__card" key={idx}>
                <main onClick={() => handleDelete(el.id)}>
                  <FaDeleteLeft />
                </main>
                <img src={el.image} alt={el.name} />
                <div className="basket__info">
                  <h3>{el.name}</h3>
                  <p>{el.price} ден.</p>
                  <div className="basket__quantity">
                    <button onClick={() => decreaseQty(el)}>-</button>
                    <span>{el.quantity}</span>
                    <button onClick={() => increaseQty(el)}>+</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        <div className="basket__total">
          <h3>Total:</h3>
          <span>{total} ден.</span>
          <button className="purchase__btn" onClick={handlePurchase}>
            Купить всё
          </button>
        </div>
      </div>
    </div>
  );
};

export default Basket;
