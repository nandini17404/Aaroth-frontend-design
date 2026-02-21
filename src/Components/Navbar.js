import { Component } from "react";
import "./NavbarStyles.css";
import { Menu } from 'lucide-react';
import { MenuItems } from "./MenuItems";
import { Link, NavLink } from "react-router-dom";
import { Link as ScrollLink, animateScroll as scroll } from "react-scroll";
import LoginModal from "./LoginModal"; // Import the LoginModal component
import logo from "./logo.png"


class Navbar extends Component {
  state = { clicked: false, isLoginModalOpen: false };

  handleClick = () => {
    this.setState({ clicked: !this.state.clicked });
  };

  handleLoginClick = (event) => {
    event.preventDefault();
    this.setState({ isLoginModalOpen: true });
  };

  handleCloseModal = () => {
    this.setState({ isLoginModalOpen: false });
  };

  render() {
    return (
      <>
        <nav className="NavbarItems fixed-top">
          <img src={logo} className="navbar-logo"/>
          <div className="menu-icons" onClick={this.handleClick}>
            <i className={this.state.clicked ? "fas fa-times" : "fas fa-bars"}></i>
          </div>
          <ul className={this.state.clicked ? "nav-menu active" : "nav-menu"}>
            {MenuItems.map((item, index) => {
              if (item.isLogin) {
                return (
                  <li key={index}>
                    <a className={item.cName} href="#" onClick={this.handleLoginClick}>
                      {item.title}
                    </a>
                  </li>
                );
              }
              return (
                <li key={index}>
                  <ScrollLink
                    className={item.cName}
                    to={item.url}
                    smooth={true}
                    duration={500}
                    offset={-70}
                    onClick={this.handleClick}
                  >
                    {item.title}
                  </ScrollLink>
                </li>
              );
            })}
          </ul>
        </nav>
        <LoginModal isOpen={this.state.isLoginModalOpen} onClose={this.handleCloseModal} />
      </>
    );
  }
}

export default Navbar;
