import RatingSystem from "../../components/ratingSystem/RatingSystem.jsx";
import LatestPosts from "../../components/latestPosts/LatestPosts.jsx";
import Brands from "../../components/brands/Brands.jsx";
import { contact } from "../../data.js";
import PageBanner from "../../components/pageBanner/PageBanner.jsx";
import "./Contact.scss";

const Contact = () => {
    return (
        <div className="contact">
            <PageBanner title="Contact" lastLabel="Contact" />
            <section className="contact-main container">
                <div className="contact-main_info">
                    <h2 className="contact-main_title">{contact.info.title}</h2>
                    <p className="contact-main_text">{contact.info.text}</p>
                    {contact.info.items.map((item) => (
                        <address className="contact-main_item" key={item.title}>
                            <h3 className="contact-main_item-title">{item.title}</h3>
                            <p className="contact-main_item-text">{item.address}</p>
                            <a className="contact-main_item-link" href={`tel:${item.phone}`}>{item.phone}</a>
                            <a className="contact-main_item-link" href={`mailto:${item.email}`}>{item.email}</a>
                        </address>
                    ))}
                </div>
                <form className="contact-main_form" onSubmit={(e) => e.preventDefault()}>
                    <h2 className="contact-main_title">{contact.form.title}</h2>
                    <p className="contact-main_text">{contact.form.text}</p>
                    {contact.form.fields.map((field) =>
                        field.name === "message" ? (
                            <textarea
                                className="contact-main_input contact-main_input--textarea"
                                key={field.name}
                                name={field.name}
                                placeholder={field.placeholder}
                                rows="6"
                            />
                        ) : (
                            <input
                                className="contact-main_input"
                                key={field.name}
                                name={field.name}
                                type={field.name === "email" ? "email" : "text"}
                                placeholder={field.placeholder}
                            />
                        )
                    )}
                    <button className="contact-main_btn" type="submit">{contact.form.button}</button>
                </form>
            </section>
            <RatingSystem />
            <LatestPosts />
            <Brands />
        </div>
    );
};

export default Contact;

