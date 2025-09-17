import { useDispatch } from "react-redux";
import { Link } from "react-router";
import { clearCart } from "../store/cartItemsSlice";

import MainButton from "./UI/MainButton/MainButton";

export default function OrderModulWindow() {
  const dispatch = useDispatch();
  const numberOrder = () => Math.round(Math.random() * 100);

  return (
    <div className="modul__bg">
      <div className="modul__block">
        <div className="empty-cart">
          <h3 className="empty-cart__title">Your order is #{numberOrder()}</h3>
          <p className="empty-cart__text">Thank you for your purchase!</p>
          <Link to="/">
            <MainButton
              onClick={() => {
                dispatch(clearCart());
              }}
            >
              Back to catalog
            </MainButton>
          </Link>
        </div>
      </div>
    </div>
  );
}
