import { NavLink } from "react-router-dom";

export default function HomePage() {
  return (
    <header>
      <nav>
        <ul>
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/movies">Moviees</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
