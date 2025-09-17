import { useDispatch, useSelector } from "react-redux";
import { setCategories } from "../store/filtersSlice";

const categoriesList = ["All", "Chair", "Table", "Sofa"];

export default function Categories() {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.filters.categories);

  return (
    <ul className="catalog__catedories">
      {categoriesList.map((item) => (
        <li
          key={item}
          onClick={() => dispatch(setCategories(item))}
          className={
            categories === item ? "catalog__item active" : "catalog__item"
          }
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
