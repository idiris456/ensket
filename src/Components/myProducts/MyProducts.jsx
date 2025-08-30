import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import "./MyProducts.scss";
import { purchaseAll } from "../../Redux/productsSlice";

const MyProducts = () => {
  const { purchased, basket } = useSelector((s) => s.productsApp);
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = async () => {
    if (!name || !phone) {
      alert("plz write the in inputs your name and number.");
      return;
    }
    if (basket.length === 0) {
      alert("empty!");
      return;
    }
    dispatch(purchaseAll());
    const token = "7576405776:AAEnKIxpS1hUvidTt5YpO0g3sT0VJJN9NFk";
    const chatId = "-1002593380664";
    const productList = basket
      .map(
        (el, idx) =>
          `${idx + 1}) <b>${el.name}</b>\nPrice: ${el.price}$\nQuantity: ${
            el.quantity
          }`
      )
      .join("\n------------------\n");
    const message = `
<b> Новый заказ от пользователя</b>
<b> Имя:</b> ${name}
<b> Телефон:</b> ${phone}
<b> Список товаров:</b>
${productList}
  `;
    try {
      const res = await fetch(
        `https://api.telegram.org/bot${token}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text: message,
            parse_mode: "HTML",
          }),
        }
      );
      const data = await res.json();
      if (!data.ok) {
        alert("Ошибка при отправке сообщения: " + data.description);
      } else {
        alert("Заказ успешно отправлен в Telegram!");
        setSent(true);
      }
    } catch (error) {
      alert("Ошибка сети при отправке сообщения");
    }
  };

  return (
    <div id="myproducts">
      <div className="container">
        <h2>Мои покупки</h2>
        {!sent && basket.length ? (
          <div className="order-form">
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="tel"
              placeholder="Your phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <button onClick={handleSubmit}>Buy</button>
          </div>
        ) : null}
        <div className="myproducts">
          {purchased.length ? (
            purchased.map((el, idx) => (
              <div className="product-card" key={idx}>
                <img src={el.image} alt={el.name} />
                <h3>{el.name}</h3>
                <p>{el.price} ден.</p>
                <p>quantity: {el.quantity}</p>
              </div>
            ))
          ) : (
            <h3>not found products</h3>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyProducts;
