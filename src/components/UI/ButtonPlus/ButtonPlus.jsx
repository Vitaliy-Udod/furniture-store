import { useDispatch, useSelector } from "react-redux";
import { addCartItem, deleteCartItem } from "../../../store/cartItemsSlice";
import styles from "./ButtonPlus.module.css";

export default function ButtonPlus({ newItem }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cartItems.cartItems);

  const itemInCart = cartItems.some((item) => item.id === newItem.id);

  const addItem = (e) => {
    e.stopPropagation();
    if (cartItems.some((item) => item.id === newItem.id)) {
      dispatch(deleteCartItem(newItem.id));
    } else {
      dispatch(addCartItem(newItem));
    }
  };
  return (
    <button
      onClick={addItem}
      style={{ backgroundColor: itemInCart ? "#58c56a" : "#dc3d3d" }}
      className={styles.button_plus}
    >
      <img src="/plus.svg" alt="plus" />
    </button>
  );
}
