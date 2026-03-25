import React from "react";

const NavBar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#">
          Práctica React Router
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link" href="/twenty-components">
                20 components
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/card">
                Card
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/calculator">
                Calculator
              </a>
            </li>
            
            <li className="nav-item">
              <a className="nav-link" href="/todo-list">
                Todo list
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/students">
                Students form
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;