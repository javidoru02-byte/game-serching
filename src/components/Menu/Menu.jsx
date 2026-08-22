import { NavLink } from "react-router-dom";

function Menu() {
  return (
    <main className="Menu">
      <ul>
        <li>
          <NavLink to="/">Головна</NavLink>
        </li>

        <li>
          <NavLink to="/news">Новини</NavLink>
        </li>

        <li>
          <NavLink to="/liked">Вподобані ігри</NavLink>
        </li>

        <li>
          <NavLink to="/serch">Пошук ігр</NavLink>
        </li>
      </ul>
    </main>
  );
}

export default Menu;
