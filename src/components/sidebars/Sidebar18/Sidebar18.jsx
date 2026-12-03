import { useState } from "react";
import logo from "./logo.svg";
import "./Sidebar18.css";

const navItems = [
  { id: "home", icon: "ph-house", label: "Home" },
  {
    id: "products",
    icon: "ph-package",
    label: "Products",
    subItems: ["Catalogue", "Inventory", "Categories"],
  },
  {
    id: "schedule",
    icon: "ph-clock",
    label: "Schedule",
    subItems: ["Today", "This Week", "Calendar", "Time Off"],
  },
  {
    id: "deliveries",
    icon: "ph-truck",
    label: "Deliveries",
    subItems: ["Active", "Completed"],
  },
  { id: "alerts", icon: "ph-warning-circle", label: "Alerts" },
  { id: "invoices", icon: "ph-receipt", label: "Invoices" },
  { id: "reports", icon: "ph-chart-bar", label: "Reports" },
  { id: "account", icon: "ph-shield-check", label: "Account" },
  { id: "settings", icon: "ph-sliders-horizontal", label: "Settings" },
];

const Header = () => (
  <header>
    <img className="logo" src={logo} alt="logo" />
    <h1>Dashboard</h1>
    <i className="icon menu-icon ph ph-sidebar-simple"></i>
  </header>
);

const SubMenu = ({ items }) => (
  <div className="sub-menu">
    <ul>
      {items.map((item) => (
        <li key={item}>
          <button type="button">{item}</button>
        </li>
      ))}
    </ul>
  </div>
);

const NavItem = ({ icon, label, subItems, isActive, onToggle }) => (
  <li className={isActive ? "active" : ""}>
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={subItems ? isActive : undefined}
    >
      <i className={`icon ph ${icon}`}></i>
      <p>{label}</p>
      {subItems && <i className="icon chevron ph ph-caret-down"></i>}
    </button>
    {subItems && <SubMenu items={subItems} />}
  </li>
);

const Nav = () => {
  const [active, setActive] = useState(null);

  return (
    <ul className="nav">
      {navItems.map(({ id, ...item }) => (
        <NavItem
          key={id}
          {...item}
          isActive={active === id}
          onToggle={() => setActive(active === id ? null : id)}
        />
      ))}
    </ul>
  );
};

export const Sidebar18 = () => (
  <section className="page sidebar-18-page">
    <aside className="sidebar-18">
      <Header />
      <Nav />
    </aside>
  </section>
);
