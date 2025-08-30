import React from "react";
import { useSelector } from "react-redux";
import "./Home.scss";

const Home = () => {
  const { products } = useSelector((s) => s.productsApp);

  return (
    <section id="home">
      <div className="container">
        <h1 className="home__title">Our Collection</h1>
        <div className="products__grid">
          {products.map((el) => (
            <div className="product__card" key={el.id}>
              <div className="product__image-wrapper">
                <img src={el.image} alt={el.name} className="product__image" />
              </div>
              <div className="product__info">
                <h2 className="product__name">{el.name}</h2>
                <p className="product__price">{el.price} ден.</p>
                <p className="product__desc">{el.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Home;
