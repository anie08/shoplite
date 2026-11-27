import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import classNames from "classnames";
import BestSellers from "../../components/bestSellers/BestSellers.jsx";
import RatingSystem from "../../components/ratingSystem/RatingSystem.jsx";
import LatestPosts from "../../components/latestPosts/LatestPosts.jsx";
import Brands from "../../components/brands/Brands.jsx";
import QuantityBox from "../../components/quantityBox/QuantityBox.jsx";
import {
    FaHeart,
    FaRegHeart,
    FaStar,
    FaRegStar,

} from "react-icons/fa";

import { productPage, products } from "../../data.js";
import { useCart } from "../../context/CartContext.jsx";
import { useWishlist } from "../../context/WishlistContext.jsx";
import "./ProductPage.scss";

const ProductDetails = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const found = products.find((item) => item.id === Number(id));
    const product = found
        ? { ...productPage, name: found.name, price: `$${found.price}`, images: [found.image] }
        : productPage;
    const MAX_QUANTITY = 10;
    const { addToCart } = useCart();
    const [isAdded, setIsAdded] = useState(false);
    const { isInWishlist, toggleWishlist } = useWishlist();
    const productId = found ? found.id : 0;
    const isLiked = isInWishlist(productId);
    const [selectedColor, setSelectedColor] = useState(
        product.colors?.items?.[0] || ""
    );
    const [selectedSize, setSelectedSize] = useState(
        product.sizes?.items?.[0] || ""
    );
    const [activeImage, setActiveImage] = useState(0);
    const [quantity, setQuantity] = useState(1);

    const [activeTab, setActiveTab] = useState(product.tabs?.[0] || "Description");
    const [reviews, setReviews] = useState(product.reviews || []);
    const [reviewRating, setReviewRating] = useState(5);
    const [reviewText, setReviewText] = useState("");
    const [reviewerName, setReviewerName] = useState("");
    const [reviewerEmail, setReviewerEmail] = useState("");
    const [reviewPhoto, setReviewPhoto] = useState(null);
    const [saveInfo, setSaveInfo] = useState(false);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
        setSelectedColor(product.colors?.items?.[0] || "");
        setSelectedSize(product.sizes?.items?.[0] || "");
        setActiveImage(0);
        setQuantity(1);
    }, [id]);

    useEffect(() => {
        if (!isAdded) return;
        const timer = setTimeout(() => setIsAdded(false), 2000);
        return () => clearTimeout(timer);
    }, [isAdded]);

    const handleAddToCart = () => {
        addToCart(
            {
                id: found ? found.id : 0,
                name: product.name,
                price: found ? found.price : Number(productPage.price.replace(/[^0-9.]/g, "")),
                image: product.images[activeImage],
            },
            Number(quantity) || 1
        );
        setIsAdded(true);
    };
    const handleOrderNow = () => {
        handleAddToCart();
        navigate("/checkout");
    };

    const handleToggleWishlist = () => {
        toggleWishlist({
            id: productId,
            name: product.name,
            price: found ? found.price : Number(productPage.price.replace(/[^0-9.]/g, "")),
            image: product.images[0],
        });
    };

    const handleReviewSubmit = (e) => {
        e.preventDefault();
        if (!reviewText.trim() || !reviewerName.trim()) return;

        const newReview = {
            id: Date.now(),
            name: reviewerName,
            avatar: reviewPhoto
                ? URL.createObjectURL(reviewPhoto)
                : product.reviews?.[0]?.avatar || "",
            rating: reviewRating,
            date: new Date().toLocaleDateString("en-US"),
            text: reviewText,
        };

        setReviews((prev) => [...prev, newReview]);
        setReviewText("");
        if (!saveInfo) {
            setReviewerName("");
            setReviewerEmail("");
        }
        setReviewPhoto(null);
    };

    const avgRating = reviews.length
        ? Math.round(
            reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
        )
        : 5;

    return (
        <div className="shoplite-product-page">
            <div className="product-top container">
                <div className="product-gallery">
                    <div className="product-gallery__thumbs">
                        {product.images.map((img, idx) => (
                            <button
                                type="button"
                                key={idx}
                                className={classNames("thumb-btn", {
                                    active: activeImage === idx,
                                })}
                                onClick={() => setActiveImage(idx)}
                            >
                                <img
                                    className="thumb-btn__img"
                                    src={img}
                                    alt={`${product.name} ${idx + 1}`}
                                />
                            </button>
                        ))}
                    </div>

                    <div className="product-gallery__main">
                        <img
                            className="product-gallery__main-img"
                            src={product.images[activeImage]}
                            alt={product.name}
                        />
                    </div>
                </div>

                <div className="product-summary">
                    <h1 className="product-summary__title">{product.name}</h1>

                    <div className="product-summary__price">{product.price}</div>

                    <div className="product-summary__stars">
                        {[1, 2, 3, 4, 5].map((star) =>
                            star <= avgRating ? (
                                <FaStar className="star-icon star-icon--filled" key={star} />
                            ) : (
                                <FaRegStar className="star-icon star-icon--empty" key={star} />
                            )
                        )}
                    </div>

                    <p className="product-summary__short-text">{product.shortText}</p>

                    <hr className="divider" />

                    {product.colors?.items?.length > 0 && (
                        <div className="variant-group">
              <span className="variant-group__label">
                {product.colors.title}
              </span>
                            <div className="variant-group__options">
                                {product.colors.items.map((color) => (
                                    <button
                                        type="button"
                                        key={color}
                                        className={classNames("variant-text-btn", {
                                            active: selectedColor === color,
                                        })}
                                        onClick={() => setSelectedColor(color)}
                                    >
                                        {color}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {product.sizes?.items?.length > 0 && (
                        <div className="variant-group">
              <span className="variant-group__label">
                {product.sizes.title}
              </span>
                            <div className="variant-group__options">
                                {product.sizes.items.map((size) => (
                                    <button
                                        type="button"
                                        key={size}
                                        className={classNames("variant-text-btn", {
                                            active: selectedSize === size,
                                        })}
                                        onClick={() => setSelectedSize(size)}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="product-summary__stock">{product.stock}</div>

                    <QuantityBox quantity={quantity} setQuantity={setQuantity} max={MAX_QUANTITY} />
                    <div className="product-actions">
                        <button
                            type="button"
                            className="btn-pill btn-pill--primary"
                            onClick={handleOrderNow}
                        >
                            {product.buttons.orderNow}
                        </button>

                        <button
                            type="button"
                            className={classNames("btn-pill btn-pill--dark", {
                                "btn-pill--added": isAdded,
                            })}
                            onClick={handleAddToCart}
                        >
                            {isAdded ? "Added ✓" : product.buttons.addToCart}
                        </button>

                        <button
                            type="button"
                            aria-label="Toggle wishlist"
                            aria-pressed={isLiked}
                            className={classNames("btn-wishlist-circle", {
                                liked: isLiked,
                            })}
                            onClick={handleToggleWishlist}
                        >
                            {isLiked ? (
                                <FaHeart className="wishlist-icon wishlist-icon--liked" />
                            ) : (
                                <FaRegHeart className="wishlist-icon wishlist-icon--unliked" />
                            )}
                        </button>
                    </div>

                    <hr className="divider" />

                    <div className="product-meta">
                        <p className="product-meta__item">{product.sku}</p>
                        <p className="product-meta__item">{product.category}</p>
                        <p className="product-meta__item">{product.tags}</p>
                    </div>
                </div>
            </div>

            <div className="product-tabs-section container">
                <div className="tabs-header">
                    {product.tabs.map((tab) => {
                        const isReviewsTab = tab.toLowerCase().startsWith("reviews");
                        const displayLabel = isReviewsTab
                            ? `Reviews (${reviews.length})`
                            : tab;

                        return (
                            <button
                                type="button"
                                key={tab}
                                className={classNames("tab-btn", {
                                    active: activeTab === tab,
                                })}
                                onClick={() => setActiveTab(tab)}
                            >
                                {displayLabel}
                            </button>
                        );
                    })}
                </div>

                <div className="tabs-content">
                    {activeTab === product.tabs[0] && (
                        <div className="tab-pane description-pane">
                            <p className="description-pane__text">{product.description}</p>
                        </div>
                    )}

                    {activeTab === product.tabs[1] && (
                        <div className="tab-pane additional-pane">
                            <div className="info-row">
                                <span className="info-row__label">{product.colors.title}</span>
                                <strong className="info-row__value">
                                    {product.colors.items.join(", ")}
                                </strong>
                            </div>
                            <div className="info-row">
                                <span className="info-row__label">{product.sizes.title}</span>
                                <strong className="info-row__value">
                                    {product.sizes.items.join(", ")}
                                </strong>
                            </div>
                            <div className="info-row">
                                <span className="info-row__label">Info</span>
                                <strong className="info-row__value">
                                    {product.sku} | {product.category} | {product.tags}
                                </strong>
                            </div>
                        </div>
                    )}

                    {activeTab === product.tabs[2] && (
                        <div className="tab-pane reviews-pane">
                            <div className="reviews-list">
                                {reviews.map((rev) => (
                                    <div className="review-card" key={rev.id}>
                                        <img
                                            src={rev.avatar}
                                            alt={rev.name}
                                            className="review-card__avatar"
                                        />
                                        <div className="review-card__body">
                                            <div className="review-card__stars">
                                                {[1, 2, 3, 4, 5].map((star) =>
                                                    star <= rev.rating ? (
                                                        <FaStar
                                                            className="review-star review-star--filled"
                                                            key={star}
                                                        />
                                                    ) : (
                                                        <FaRegStar
                                                            className="review-star review-star--empty"
                                                            key={star}
                                                        />
                                                    )
                                                )}
                                            </div>
                                            <div className="review-card__author">
                                                <strong className="review-card__name">
                                                    {rev.name}
                                                </strong>{" "}
                                                – <span className="review-card__date">{rev.date}</span>
                                            </div>
                                            <p className="review-card__text">{rev.text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <form className="review-form" onSubmit={handleReviewSubmit}>
                                <h3 className="review-form__title">
                                    {product.reviewForm.title}
                                </h3>
                                <p className="review-form__note">{product.reviewForm.note}</p>

                                <div className="review-form__field">
                                    <label className="review-form__label">
                                        {product.reviewForm.ratingLabel}
                                    </label>
                                    <div className="star-picker">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                type="button"
                                                key={star}
                                                className="star-picker__btn"
                                                onClick={() => setReviewRating(star)}
                                            >
                                                {star <= reviewRating ? (
                                                    <FaStar className="star-picker__icon star-picker__icon--filled" />
                                                ) : (
                                                    <FaRegStar className="star-picker__icon star-picker__icon--empty" />
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="review-form__field">
                                    <label className="review-form__label">
                                        {product.reviewForm.photoLabel}
                                    </label>
                                    <label className="file-upload-btn">
                    <span className="file-upload-btn__text">
                      {reviewPhoto
                          ? reviewPhoto.name
                          : product.reviewForm.fileButton}
                    </span>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            className="file-upload-btn__input"
                                            hidden
                                            onChange={(e) =>
                                                setReviewPhoto(e.target.files?.[0] || null)
                                            }
                                        />
                                    </label>
                                </div>

                                <div className="review-form__field">
                  <textarea
                      rows="4"
                      required
                      className="review-form__textarea"
                      placeholder={product.reviewForm.reviewPlaceholder}
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                  />
                                </div>

                                <div className="review-form__row">
                                    <input
                                        type="text"
                                        required
                                        className="review-form__input"
                                        placeholder={product.reviewForm.namePlaceholder}
                                        value={reviewerName}
                                        onChange={(e) => setReviewerName(e.target.value)}
                                    />
                                    <input
                                        type="email"
                                        required
                                        className="review-form__input"
                                        placeholder={product.reviewForm.emailPlaceholder}
                                        value={reviewerEmail}
                                        onChange={(e) => setReviewerEmail(e.target.value)}
                                    />
                                </div>

                                <label className="review-form__checkbox">
                                    <input
                                        type="checkbox"
                                        className="review-form__checkbox-input"
                                        checked={saveInfo}
                                        onChange={(e) => setSaveInfo(e.target.checked)}
                                    />
                                    <span className="review-form__checkbox-text">
                    {product.reviewForm.checkbox}
                  </span>
                                </label>

                                <button
                                    type="submit"
                                    className="btn-pill btn-pill--primary review-form__submit"
                                >
                                    {product.reviewForm.button}
                                </button>
                            </form>
                        </div>
                    )}
                </div>
            </div>
            <BestSellers title={productPage.related.title} isSlider={false} productIds={productPage.related.productIds}/>
      <RatingSystem/>
<LatestPosts/>
            <Brands/>
        </div>
    );
};

export default ProductDetails;