import { useState } from "react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router";

import Logo from "./UI/Logo/Logo";

export default function Header() {
  const cartItems = useSelector((state) => state.cartItems.cartItems);

  const [openMenuList, setOpenMenuList] = useState(false);

  function MenuItem({ children, address }) {
    return (
      <li className="header__item">
        <NavLink
          onClick={() => {
            setOpenMenuList(false);
          }}
          to={address}
          className="header__link"
        >
          {children}
        </NavLink>
      </li>
    );
  }

  return (
    <header className="header section-block">
      <div className="container">
        <nav className="header__nav">
          <Logo />

          <ul
            className="header__list"
            style={{ display: openMenuList ? "flex" : "" }}
          >
            <MenuItem address="/">Home</MenuItem>

            <MenuItem address="/cart">
              Cart
              {cartItems.length > 0 && (
                <div className="header__link-numb">{cartItems.length}</div>
              )}
            </MenuItem>

            <MenuItem address="/about-us">About us</MenuItem>
          </ul>

          <div
            onClick={() => {
              setOpenMenuList(!openMenuList);
            }}
            className="burger"
          >
            <div className="burger-line"></div>
            <div className="burger-line"></div>
            <div className="burger-line"></div>
          </div>
        </nav>
      </div>
    </header>
  );
}
