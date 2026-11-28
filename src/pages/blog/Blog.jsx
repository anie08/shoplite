import RatingSystem from "../../components/ratingSystem/RatingSystem.jsx";
import Brands from "../../components/brands/Brands.jsx";
import PageBanner from "../../components/pageBanner/PageBanner.jsx";
import LatestPosts from "../../components/latestPosts/LatestPosts.jsx";
import "./Blog.scss";
const Blog = () => {
    return (
        <div className="blog">
            <PageBanner title="Blog" lastLabel="Blog" />
            <LatestPosts />
            <RatingSystem />
            <Brands />
        </div>
    );
};

export default Blog;
