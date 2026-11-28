import { home, products } from "../../data.js";
import SectionTitle from "../sectionTitle/SectionTitle.jsx";
import Card from "../card/Card.jsx";
import "./ItemLists.scss"
const ItemLists = () => {
    return (
        <section className="item-lists">
            <div className="item-lists_inner container">

                {home.itemLists.map((list) => (
                    <div className="item-lists_column" key={list.title}>
                        <SectionTitle title={list.title} isColumn />
<div className="card_info">
    {products
        .filter((product) => list.productIds.includes(product.id))
        .map((product) => (
            <Card
                key={product.id}
                id={product.id}
                image={product.image}
                name={product.name}
                price={product.price}
                oldPrice={product.oldPrice}
            />
        ))}
</div>
                    </div>
                ))}

            </div>
        </section>
    );
};

export default ItemLists;