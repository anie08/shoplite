import { FaMinus, FaPlus } from "react-icons/fa";
import "./QuantityBox.scss";

const QuantityBox = ({ quantity, setQuantity, max = 10 }) => {
    const handleChange = (e) => {
        const value = e.target.value;
        if (value === "") {
            setQuantity("");
            return;
        }
        setQuantity(Math.min(max, Math.max(1, Number(value))));
    };

    const handleBlur = () => {
        if (quantity === "") setQuantity(1);
    };

    return (
        <div className="quantity-box">
            <button
                className="quantity-box_btn"
                type="button"
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
                onClick={() => setQuantity((q) => Math.max(1, Number(q) - 1))}
            >
                <FaMinus />
            </button>
            <input
                className="quantity-box_input"
                type="number"
                min="1"
                max={max}
                value={quantity}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-label="Quantity"
            />
            <button
                className="quantity-box_btn"
                type="button"
                aria-label="Increase quantity"
                disabled={quantity >= max}
                onClick={() => setQuantity((q) => Math.min(max, Number(q) + 1))}
            >
                <FaPlus />
            </button>
        </div>
    );
};

export default QuantityBox;