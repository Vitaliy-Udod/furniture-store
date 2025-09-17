import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchItems } from "../store/itemsSlice";
import { setSearchValue } from "../store/filtersSlice";

import CardItem from "../components/CardItem";
import Banner from "../components/Banner";
import Categories from "../components/Categories";
import Sort from "../components/Sort";

const banners = [
  {
    title: {
      mainText: "Exclusive furniture for",
      accentText: "your home",
    },
    subtitle: {
      mainText: "From the",
      accentText: "best manufacturers",
    },
    imageUrl: "/banner-1.jpg",
  },
  {
    title: {
      mainText: "10% Off Your",
      accentText: "First Order",
    },
    subtitle: {
      mainText: "You can find out more about the conditions from",
      accentText: "our consultants",
    },
    imageUrl: "/banner-2.jpg",
  },
];

export default function HomePage({ openModulWindow }) {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.filters.categories);
  const searchValue = useSelector((state) => state.filters.searchValue);
  const sort = useSelector((state) => state.filters.sort);
  const items = useSelector((state) => state.items.items);

  useEffect(() => {
    const sortParams = () => {
      if (sort === "Title") {
        return "&sortBy=title";
      } else if (sort === "Price from min") {
        return "&sortBy=price&order=asc";
      } else if (sort === "Price from max") {
        return "&sortBy=price&order=desc";
      }
    };

    const categoriesParams =
      categories === "All" ? "" : `&type=${categories.toLowerCase()}`;

    const searchValueParams = searchValue.length
      ? `&search=${searchValue}`
      : "";

    const params = `?${sortParams()}${categoriesParams}${searchValueParams}`;

    dispatch(fetchItems(params));
  }, [categories, searchValue, sort]);

  return (
    <>
      <section className="baner section-block">
        <div className="container">
          <Banner {...banners[0]} />
        </div>
      </section>

      <section className="catalog section-block">
        <div className="container">
          <h2 className="section-title">Catalog</h2>
          <div className="catalog__filters">
            <Categories />

            <div className="catalog__input-inner">
              <input
                onChange={(e) => dispatch(setSearchValue(e.target.value))}
                value={searchValue}
                type="text"
                className="catalog__input"
                placeholder="Search furniture..."
              />
              {searchValue.length > 0 && (
                <img
                  onClick={() => dispatch(setSearchValue(""))}
                  src="./delete.svg"
                  alt="delete"
                  className="catalog__input-img"
                />
              )}
            </div>

            <Sort />
          </div>

          <div className="catalog__cards">
            {items.map((item) => (
              <CardItem
                key={item.id}
                {...item}
                openModulWindow={openModulWindow}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="baner section-block">
        <div className="container">
          <Banner {...banners[1]} />
        </div>
      </section>
    </>
  );
}
