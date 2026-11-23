import Products from "../../components/products/Products.jsx"
import RatingSystem from "../../components/ratingSystem/RatingSystem.jsx";
import LatestPosts from "../../components/latestPosts/LatestPosts.jsx";
import Brands from "../../components/brands/Brands.jsx";
import "./Shop.scss"
const Shop = () => {
   return(<div className="shop">
<Products/>
           <RatingSystem/>
           <LatestPosts/>
           <Brands/>
        </div>
    );
};

export default Shop;