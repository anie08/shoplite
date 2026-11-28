import "./Header.scss";
import { Link, NavLink, useLocation } from "react-router-dom";
import { NAVIGATION ,HEADER_ICONS } from "../../constants";
import { topInfo } from "../../data";
import logo from "../../assets/logo/logo.svg"
import classNames from "classnames";
import { RxHamburgerMenu } from "react-icons/rx";
import MobileMenu from "../mobileMenu/MobileMenu.jsx"
import { useRef, useState, useEffect } from "react";
import useClickOutside from "../../hooks/useClickOutside.js";
import { Icon } from "@iconify/react";
import { useCart } from "../../context/CartContext.jsx";
import { useWishlist } from "../../context/WishlistContext.jsx";

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { count } = useCart();
    const { wishlist } = useWishlist();
    const { pathname } = useLocation();
    const closeMenu = () => {

        setIsOpen(false);
    };
    const [isPagesOpen, setIsPagesOpen] = useState(false);
    const pagesRef = useRef(null);
    useClickOutside(pagesRef, () => setIsPagesOpen(false), isPagesOpen);
    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };
    const [isTopOpen, setIsTopOpen] = useState(
        () => localStorage.getItem("topBarClosed") !== "true"
    );

    const closeTopBar = () => {
        setIsTopOpen(false);
        localStorage.setItem("topBarClosed", "true");
    };

    useEffect(() => {
        fetch('https://dummyjson.com/products')
            .then(res => res.json())
            .then(data => console.log(data));
    },[])



    return (
        <>
        <header className="header">
            {isTopOpen && (
            <div className="header-top">
                <div className="header-top_inner container">
                    {topInfo.map((item) => (
                        <span className="header-top_text" key={item.id}>
              {item.text}{" "}

                            {item.link?.to && (
                                <Link className="header-top_link " to={item.link.to}>
                                    {item.link.label}
                                </Link>
                            )}
                            {item.link?.href && (
                                <a className="header-top_link  header-top_link--removed-underline " href={item.link.href}>
                                    {item.link.label}
                                </a>
                            )}
            </span>
                    ))}
                    <button className="header-top_close" type="button" aria-label="Close" onClick={closeTopBar}>
                        <Icon icon="solar:close-circle-outline" />
                    </button>
                </div>
            </div>)}
                <div className="header-nav">
                    <div className="header-nav_inner container">
                        <Link className="header-nav_logo" to="/">
                            <img src={logo} alt="ShopLite" />
                        </Link>
                        <nav className="header-nav_menu">
                            <ul className="header-nav_list">
                                {NAVIGATION.map((item) => (<li
                                    className="header-nav_item"
                                    key={item.name}
                                    ref={item.children ? pagesRef : null}
                                >
                                        {item.children ? (
                                            <>
                                                <button
                                                    className={classNames("header-nav_link", {
                                                        "header-nav_link--active": item.children.some((child) => child.to === pathname),
                                                    })}                                                    type="button"
                                                    aria-expanded={isPagesOpen}
                                                    onClick={() => setIsPagesOpen(!isPagesOpen)}
                                                >
                                                    {item.name}
                                                </button>
                                                {isPagesOpen && (
                                                    <ul className="header-nav_dropdown">
                                                        {item.children.map((child) => (
                                                            <li className="header-nav_dropdown-item" key={child.name}>
                                                                <NavLink
                                                                    className={({ isActive }) =>
                                                                        classNames("header-nav_dropdown-link", {
                                                                            "header-nav_dropdown-link--active": isActive,
                                                                        })
                                                                    }                                                                    to={child.to}
                                                                    onClick={() => setIsPagesOpen(false)}
                                                                >
                                                                    {child.name}
                                                                </NavLink>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                )}
                                            </>
                                        ) : (
                                            <NavLink
                                                to={item.to}
                                                end={item.to === "/"}
                                                className={({ isActive }) =>
                                                    classNames("header-nav_link", {
                                                        "header-nav_link--active": isActive,
                                                    })
                                                }
                                            >
                                                {item.name}
                                            </NavLink>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    <ul className="header-nav_icons">
                        {HEADER_ICONS.map((item) => (
                            <li className="header-nav_icon-item" key={item.name}>
                                {item.to ? (
                                    <Link className="header-nav_icon" to={item.to} aria-label={item.label}>
                                        <Icon icon={item.icon} />
                                        {item.name === "cart" && count > 0 && (
                                            <span className="header-nav_badge">{count}</span>
                                        )}
                                        {item.name === "wishlist" && wishlist.length > 0 && (
                                            <span className="header-nav_badge">{wishlist.length}</span>
                                        )}
                                    </Link>
                                ) : (
                                    <button className="header-nav_icon" type="button" aria-label={item.label}>
                                        <Icon icon={item.icon} />
                                    </button>
                                )}
                            </li>
                        ))}
                    </ul>

                        <button className="header-nav_burger" type="button" aria-label="Open menu" onClick={toggleMenu}>
                            <RxHamburgerMenu size={24} />
                        </button>

</div>
                </div>

        </header>
    <MobileMenu closeMenu={closeMenu} isOpen={isOpen} />
        </>
    );
};

export default Header;