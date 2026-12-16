import { useState } from "react";
import logo from "./logo.svg";
import "./Navbar6.css";

const SUBMENU_PADDING = 18;

const items = [
  { name: "Home", items: ["Biography", "Background", "Interests"] },
  { name: "Portfolio", items: ["Projects", "Portfolio", "Apps"] },
  { name: "Contact", items: ["Instagram", "Facebook", "LinkedIn"] },
];

const Submenu = ({ item, open, left }) => (
  <div
    className={`submenu ${open ? "open" : ""}`}
    style={{ left: `${left - SUBMENU_PADDING}px` }}
  >
    <div className="panel">
      <ul>
        {item?.items.map((subItem) => (
          <li key={subItem}>{subItem}</li>
        ))}
      </ul>
    </div>
  </div>
);

const MenuItem = ({ name, isActive, onHover }) => (
  <li
    className={isActive ? "active" : ""}
    onMouseEnter={(event) => onHover(event.currentTarget)}
  >
    {name}
  </li>
);

const Menu = () => {
  const [activeItem, setActiveItem] = useState(null);
  const [open, setOpen] = useState(false);
  const [left, setLeft] = useState(0);

  const handleHover = (item, element) => {
    setActiveItem(item);
    setLeft(element.offsetLeft);
    setOpen(true);
  };

  return (
    <div className="menu">
      <div className="menu-inner" onMouseLeave={() => setOpen(false)}>
        <ul>
          {items.map((item) => (
            <MenuItem
              key={item.name}
              name={item.name}
              isActive={open && activeItem === item}
              onHover={(element) => handleHover(item, element)}
            />
          ))}
        </ul>
        <Submenu item={activeItem} open={open} left={left} />
      </div>
    </div>
  );
};

const Actions = () => (
  <>
    <label className="search">
      <input type="search" placeholder="Search" />
      <span className="search-icon material-symbols-outlined">search</span>
    </label>
    <span className="material-symbols-outlined">menu</span>
  </>
);

export const Navbar6 = () => (
  <section className="page navbar-6-page">
    <nav className="navbar-6">
      <a className="logo" href="/">
        <img src={logo} alt="Home" />
      </a>
      <Menu />
      <Actions />
    </nav>
  </section>
);
