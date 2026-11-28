import RatingSystem from "../../components/ratingSystem/RatingSystem.jsx";
import LatestPosts from "../../components/latestPosts/LatestPosts.jsx";
import Brands from "../../components/brands/Brands.jsx";
import { checkout } from "../../data.js";
import PageBanner from "../../components/pageBanner/PageBanner.jsx";
import { useCart } from "../../context/CartContext.jsx";
import "./Checkout.scss";

const Checkout = () => {
    const { items } = useCart();
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <div className="checkout">
            <PageBanner title="Checkout" lastLabel="Checkout" />

            <section className="checkout-main container">
                <form id="checkout-form" className="checkout-main_form" onSubmit={(e) => e.preventDefault()}>
                    <h2 className="checkout-main_title">{checkout.billing.title}</h2>
                    {checkout.billing.fields.map((field) => (
                        <label className="checkout-main_field" key={field.name}>
                            {field.label && <span className="checkout-main_label">{field.label}</span>}
                            <input
                                className="checkout-main_input"
                                name={field.name}
                                type={field.name === "email" ? "email" : "text"}
                                placeholder={field.placeholder}
                            />
                        </label>
                    ))}
                </form>

                <div className="checkout-main_additional">
                    <h2 className="checkout-main_title">{checkout.additional.title}</h2>
                    <label className="checkout-main_field">
                        <span className="checkout-main_label">{checkout.additional.label}</span>
                        <textarea
                            className="checkout-main_input checkout-main_input--textarea"
                            placeholder={checkout.additional.placeholder}
                            rows="5"
                            form="checkout-form"
                        />
                    </label>
                </div>
            </section>

            <section className="checkout-summary container">
                <aside className="checkout-main_summary">
                    <h2 className="checkout-main_title">{checkout.totals.title}</h2>
                    <div className="checkout-main_rows">
                        <p className="checkout-main_row">
                            <span className="checkout-main_row-label">{checkout.totals.subtotal}</span>
                            <span className="checkout-main_row-price">${total.toFixed(2)}</span>
                        </p>
                        <p className="checkout-main_row">
                            <span className="checkout-main_row-label">{checkout.totals.total}</span>
                            <span className="checkout-main_row-price">${total.toFixed(2)}</span>
                        </p>
                    </div>

                    <div className="checkout-main_payments">
                        {checkout.paymentOptions.map((option, index) => (
                            <label className="checkout-main_payment" key={option}>
                                <input
                                    className="checkout-main_radio"
                                    type="radio"
                                    name="payment"
                                    defaultChecked={index === 0}
                                />
                                {option}
                            </label>
                        ))}
                    </div>

                    <button className="checkout-main_btn" type="submit" form="checkout-form">
                        {checkout.button}
                    </button>
                </aside>
            </section>
            <RatingSystem />
            <LatestPosts />
            <Brands />
        </div>
    );
};

export default Checkout;

