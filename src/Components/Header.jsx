import React from 'react'
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <div>
         <nav className="navbar">
            <div className="navbar-logo">Hesoyam Food's</div>

            <ul className="navbar-menu">
                <li>
                <NavLink to="/" end className="navbar-link">
                    Accueil
                </NavLink>
                </li>

                <li>
                <NavLink to="/recette" className="navbar-link">
                    Recettes
                </NavLink>
                </li>

                <li>
                <NavLink to="/contact" className="navbar-link">
                    Contact
                </NavLink>
                </li>
            </ul>
        </nav>
    </div>
  )
}

export default Header
