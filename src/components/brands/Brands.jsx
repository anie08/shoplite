import {brands} from "../../data.js";
import './Brands.scss'
const Brands = () => {
    return (
        <section className=" brands">
            <ul className="brands_inner container">

                {brands.map((brand) => (

                <li className="brands_item" key={brand.id}>
                    <img className="brands_img" src={brand.image} alt={brand.name} />
                </li>

                ))}
            </ul>

        </section>
    );
};

export default Brands;