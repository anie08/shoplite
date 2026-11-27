import { posts, blogPost } from "../../data.js";
import "./BlogPost.scss";
import { Link, useParams } from "react-router-dom";
import BlogReview from "../../components/blogReview/BlogReview.jsx";
const BlogPost = () => {
    const { id } = useParams();
    const post = posts.find((item) => item.id === Number(id)) || posts[0];

    return (
        <div className="blog-post">
            <article className="blog-post_article container">
                <div className="blog-post_img-box">
                    <img src={post.image} alt={post.title} />
                </div>

                <p className="blog-post_meta">{post.date} - {post.category}</p>
                <h1 className="blog-post_title">{post.title}</h1>

                {blogPost.paragraphs.map((text, index) => (
                    <p className="blog-post_text" key={index}>{text}</p>
                ))}

                <blockquote className="blog-post_quote">“{blogPost.quote}”</blockquote>

                <section className="blog-post_section">
                    <h2 className="blog-post_subtitle">{blogPost.sections[0].title}</h2>
                    <p className="blog-post_text">{blogPost.sections[0].text}</p>
                </section>

                <section className="blog-post_media">
                    <div className="blog-post_media-img">
                        <img src={blogPost.sectionImage} alt={blogPost.sections[1].title} />
                    </div>
                    <div className="blog-post_section">
                        <h2 className="blog-post_subtitle">{blogPost.sections[1].title}</h2>
                        <p className="blog-post_text">{blogPost.sections[1].text}</p>
                    </div>
                </section>

                <p className="blog-post_text">{blogPost.lastParagraph}</p>

                <div className="blog-post_bottom">
                    <ul className="blog-post_tags">
                        {blogPost.tags.map((tag, index) => (
                            <li className="blog-post_tag" key={index}>{tag}</li>
                        ))}
                    </ul>
                    <p className="blog-post_share">{blogPost.shareLabel}</p>
                </div>

                <nav className="blog-post_nav">
                    <Link className="blog-post_nav-link" to={`/blog/${post.id === 1 ? posts.length : post.id - 1}`}>
                        ← {blogPost.previous.title}
                    </Link>
                    <Link className="blog-post_nav-link" to={`/blog/${post.id === posts.length ? 1 : post.id + 1}`}>
                        {blogPost.next.title} →
                    </Link>
                </nav>
            </article>
<BlogReview/>
        </div>
    );
};

export default BlogPost;