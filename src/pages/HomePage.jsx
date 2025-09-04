import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchItems } from "../store/itemsSlice";
import CardItem from "../components/CardItem";
import Banner from "../components/Banner";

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

const typeList = ["All", "Chair", "Table", "Sofa"];

export default function HomePage({ openModulWindow }) {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.items.items);
  const [activeType, setActiveType] = useState(0);

  useEffect(() => {
    dispatch(fetchItems());
    window.scrollTo(0, 0);
  }, []);

  const filterItems = items.filter((item) => {
    if (activeType === 0) {
      return item;
    } else {
      return item.type === typeList[activeType].toLowerCase();
    }
  });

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
          <ul className="catalog__list">
            {typeList.map((item, index) => (
              <li
                key={item}
                onClick={() => setActiveType(index)}
                className={
                  activeType === index
                    ? "catalog__item active"
                    : "catalog__item"
                }
              >
                {item}
              </li>
            ))}
          </ul>
          <div className="catalog__cards">
            {filterItems.map((item) => (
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
