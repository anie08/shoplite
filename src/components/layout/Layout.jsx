import Header from "../header/Header";
import Footer from "../footer/Footer";
import Instagram from "../instagram/Instagram.jsx";
import {useEffect} from "react";
import { Outlet, useLocation } from "react-router-dom";

const Layout = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return (
        <>
            <Header />
            <main className="layout_page" key={pathname}>
                <Outlet />
            </main>
            <Instagram />
            <Footer />
        </>
    );
};

export default Layout;