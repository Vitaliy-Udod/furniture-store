import { useDispatch } from "react-redux";
import { deleteCartItem } from "../store/cartItemsSlice";

export default function CartItem({ id, imageUrl, title, price }) {
  const dispatch = useDispatch();

  return (
    <div className="cart__card">
      <img src={imageUrl} alt="furniture image" className="cart__card-img" />
      <div className="cart__card-info">
        <h3 className="cart__card-title">{title}</h3>
        <div className="cart__card-price">{price} ₴</div>
      </div>
      <div
        onClick={() => {
          dispatch(deleteCartItem(id));
        }}
        className="cart__card-delete"
      >
        <img
          className="cart__card-delete-icon"
          src="/delete.svg"
          alt="delete"
        />
      </div>
    </div>
  );
}
