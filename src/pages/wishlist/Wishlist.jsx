import { Link } from "react-router-dom";
import PageBanner from "../../components/pageBanner/PageBanner.jsx";
import Card from "../../components/card/Card.jsx";
import { useWishlist } from "../../context/WishlistContext.jsx";
import "./Wishlist.scss";

const Wishlist = () => {
    const { wishlist } = useWishlist();

    return (
        <div className="wishlist">
            <PageBanner title="Wishlist" lastLabel="Wishlist" />
            <section className="wishlist_inner container">
                {wishlist.length > 0 ? (
                    <ul className="wishlist_grid">
                        {wishlist.map((item) => (
                            <li className="wishlist_item" key={item.id}>
                                <Card isFull id={item.id} image={item.image} name={item.name} price={item.price} />
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="wishlist_empty">
                        Your wishlist is empty. <Link className="wishlist_link" to="/shop">Go to shop</Link>
                    </p>
                )}
            </section>
        </div>
    );
};

export default Wishlist;