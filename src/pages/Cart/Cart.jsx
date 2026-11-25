import { cart } from "../../data.js";
import PageBanner from "../../components/pageBanner/PageBanner.jsx";
import "./Cart.scss";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext.jsx";
import QuantityBox from "../../components/quantityBox/QuantityBox.jsx";
import RatingSystem from "../../components/ratingSystem/RatingSystem.jsx";
import LatestPosts from "../../components/latestPosts/LatestPosts.jsx";
import Brands from "../../components/brands/Brands.jsx";
const Cart = () => {

    const { items, removeFromCart, updateQuantity } = useCart();
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <div className="cart">
            <PageBanner title="Cart" lastLabel="Cart" />
            <section className="cart-main container">
                <ul className="cart-main_list">
                    {items.map((item) => (
                        <li className="cart-main_item" key={item.id}>
                            <Link className="cart-main_img-box" to={`/products/${item.id}`}>
                                <img src={item.image} alt={item.name} />
                            </Link>
                            <p className="cart-main_name">{item.name}</p>
                            <QuantityBox
                                quantity={item.quantity}
                                setQuantity={(value) => updateQuantity(item.id, value)}
                            />                            <p className="cart-main_price">${item.price * item.quantity}</p>
                            <button
                                className="cart-main_remove"
                                type="button"
                                aria-label={`Remove ${item.name}`}
                                onClick={() => removeFromCart(item.id)}
                            >
                                ✕
                            </button>
                        </li>
                    ))}
                    {items.length === 0 && (
                        <li className="cart-main_empty">
                            Your cart is empty. <Link className="cart-main_empty-link" to="/shop">Go to shop</Link>
                        </li>
                    )}
                </ul>

                <div className="cart-main_totals">
                    <h2 className="cart-main_title">{cart.totals.title}</h2>
                    <p className="cart-main_row">
                        {cart.totals.subtotal} <span className="cart-main_sum">${total}</span>
                    </p>
                    <p className="cart-main_row">
                        {cart.totals.total} <span className="cart-main_sum">${total}</span>
                    </p>
                    <div className="cart-main_buttons">
                        <Link className="cart-main_btn cart-main_btn--light" to="/shop">{cart.buttons.continue}</Link>
                        <Link className="cart-main_btn" to="/checkout">{cart.buttons.checkout}</Link>
                    </div>
                </div>
            </section>
            <RatingSystem />
            <LatestPosts />
            <Brands/>
        </div>
    );
};

export default Cart;
