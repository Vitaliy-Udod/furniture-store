import { useDispatch, useSelector } from "react-redux";
import { setSort } from "../store/filtersSlice";
import { useState } from "react";

const sortList = ["Title", "Price from min", "Price from max"];

export default function Sort() {
  const [popupOpen, setPopupOpen] = useState(false);
  const dispatch = useDispatch();
  const sort = useSelector((state) => state.filters.sort);

  const changeSort = (item) => {
    dispatch(setSort(item));
    setPopupOpen(false);
  };

  return (
    <div className="catalog__sort">
      <div
        onClick={() => {
          setPopupOpen(!popupOpen);
        }}
        className="catalog__sort-value"
      >
        Sort by: <span>{sort}</span>
      </div>
      {popupOpen && (
        <ul className="catalog__sort-list">
          {sortList.map((item) => (
            <li
              onClick={() => changeSort(item)}
              key={item}
              className="catalog__sort-item"
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
