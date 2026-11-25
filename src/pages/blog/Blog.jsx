import PageBanner from "../../components/pageBanner/PageBanner.jsx";
import LatestPosts from "../../components/latestPosts/LatestPosts.jsx";
import "./Blog.scss";
const Blog = () => {
    return (
        <div className="blog">
            <PageBanner title="Blog" lastLabel="Blog" />
            <LatestPosts />
        </div>
    );
};

export default Blog;