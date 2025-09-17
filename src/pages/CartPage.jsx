import { Link } from "react-router";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import CartItem from "../components/CartItem";
import OrderModulWindow from "../components/OrderModulWindow";
import MainButton from "../components/UI/MainButton/MainButton";

export default function CartPages() {
  const cartItems = useSelector((state) => state.cartItems.cartItems);
  const totalCount = cartItems.reduce((sum, item) => item.price + sum, 0);
  const [orderWindowOpen, setOrderWindowOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {orderWindowOpen && <OrderModulWindow />}
      <section className="cart  section-block">
        <div className="container cart-container">
          {cartItems.length > 0 ? (
            <>
              <h2 className="section-title">Cart</h2>
              <div className="cart__cards">
                {cartItems.map((item) => (
                  <CartItem key={item.id} {...item} />
                ))}
              </div>

              <div className="cart__total">
                <h3 className="cart__total-title">Total:</h3>
                <div className="cart__total-numb">{totalCount} ₴</div>
              </div>
              <div className="cart__btn-inner">
                <MainButton
                  onClick={() => {
                    setOrderWindowOpen(true);
                  }}
                >
                  Place an order
                </MainButton>
              </div>
            </>
          ) : (
            <div className="empty-cart">
              <h3 className="empty-cart__title">Your cart is empty!</h3>
              <Link to="/" className="empty-cart__btn">
                <MainButton>Back to catalog</MainButton>
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
