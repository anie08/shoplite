import { useNavigate } from "react-router-dom";
import "./Card.scss";
import classNames from "classnames";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
const Card = ({ id, image, images, name, price, oldPrice, isFull, link }) => {
    const navigate = useNavigate();

    const handleClick = () => {

        navigate(link || `/products/${id}`);
    };

    return (
        <div
            className={classNames("card", { "card--full": isFull })}
            onClick={handleClick}
        >
            <div className="card_img-box">
                {images?.length > 1 ? (
                    <Swiper
                        className="card_slider"
                        modules={[Pagination]}
                        pagination={{ clickable: true }}
                        nested
                    >
                        {images.map((src) => (
                            <SwiperSlide className="card_slide" key={src}>
                                <img className="card_img" src={src} alt={name} loading="lazy" />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                ) : (
                    <img className="card_img" src={image} alt={name} loading="lazy" />
                )}
            </div>
            <div className="card_info">
                <p className="card_name">{name}</p>
                <div className="card_prices">
                    {oldPrice && <span className="card_old-price">${oldPrice}</span>}
                    {price && <span className="card_price">${price}</span>}
                </div>
            </div>
        </div>
    );
};

export default Card;