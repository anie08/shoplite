import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/home/Home.jsx";
import AboutUs from "./pages/about/AboutUs.jsx"
import Shop from "./pages/shop/Shop.jsx"
import ProductDetails from "./pages/productPage/ProductPage.jsx";
import Blog from "./pages/blog/Blog.jsx";
import Contact from "./pages/contact/Contact.jsx";
import Cart from "./pages/Cart/Cart.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import Checkout from "./pages/checkout/Checkout.jsx"
import BlogPost from "./pages/blogPost/BlogPost.jsx";
import Wishlist from "./pages/wishlist/Wishlist.jsx";
import { WishlistProvider } from "./context/WishlistContext.jsx";
const App = () => {
    return (
        <CartProvider>
        <WishlistProvider>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="about" element={<AboutUs />} />
                    <Route path="shop" element={<Shop />} />
                    <Route path="products/:id" element={<ProductDetails />} />
                    <Route path="blog" element={<Blog />} />
                    <Route path="contact" element={<Contact />} />
                    <Route path="cart" element={<Cart />} />
                    <Route path="checkout" element={<Checkout />} />
                    <Route path="blog/:id" element={<BlogPost />} />
                    <Route path="wishlist" element={<Wishlist />} />
                </Route>

                {/*<Route path="contact" element={<Contact />} />*/}
                    {/*<Route path="cart" element={<Cart />} />*/}
                    {/*<Route path="wishlist" element={<Wishlist />} />*/}
                    {/*<Route path="*" element={<NotFound />} />*/}

            </Routes>
        </BrowserRouter>
        </WishlistProvider>
        </CartProvider>
    );
};

export default App;