import Picture from "../picture/Picture.jsx";
import { instagram } from "../../data.js";
import "./Instagram.scss";

const Instagram = () => {
    return (
        <section className="instagram">
            <div className="instagram_inner container">
                <h2 className="instagram_title">{instagram.title}</h2>
                <ul className="instagram_list">
                    {instagram.images.map((item) => (
                        <li className="instagram_item" key={item.id}>
                            <Picture className="instagram_img" src={item.image} alt={item.alt} />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default Instagram;

