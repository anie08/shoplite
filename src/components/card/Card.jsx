import { useNavigate } from "react-router-dom";
import "./Card.scss";
import classNames from "classnames";
import Picture from "../picture/Picture.jsx";
const Card = ({ id, image, name, price, oldPrice, isFull }) => {
    const navigate = useNavigate();

    const handleClick = () => {

        navigate(`/products/${id}`);
    };

    return (
        <div
            className={classNames("card", { "card--full": isFull })}
            onClick={handleClick}
        >
            <div className="card_img-box">
                <Picture
                    className={classNames("card_img", { "card_img--photo": image?.endsWith(".jpg") })}
                    src={image}
                    alt={name}
                />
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