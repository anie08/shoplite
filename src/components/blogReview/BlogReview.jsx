import classNames from "classnames";
import { blogPost } from "../../data.js";
import "./BlogReview.scss";
import { useState } from "react";
const BlogReview = () => {
    const form = blogPost.commentForm;
    const [comments, setComments] = useState(blogPost.comments);

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = new FormData(e.target);

        const newComment = {
            id: Date.now(),
            name: data.get("name"),
            avatar: "/images/people/avatar-1.jpg",
            date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" }),
            text: data.get("comment"),
            isReply: false,
        };

        setComments([...comments, newComment]);
        e.target.reset();
    };
    return (
        <section className="blog-review    container">
            <h2 className="blog-review_title">{comments.length} Comments</h2>
            <ul className="blog-review_list">
                {comments.map((comment) => (
                    <li
                        key={comment.id}
                        className={classNames("blog-review_comment", {
                            "blog-review_comment--reply": comment.isReply,
                        })}
                    >
                        <div className="blog-review_avatar">
                            <img src={comment.avatar} alt={comment.name} />
                        </div>
                        <div className="blog-review_info">
                            <h3 className="blog-review_name">
                                {comment.name} <span className="blog-review_date">{comment.date}</span>
                            </h3>
                            <p className="blog-review_text">{comment.text}</p>
                            <button className="blog-review_reply" type="button">
                                {blogPost.replyButton}
                            </button>
                        </div>
                    </li>
                ))}
            </ul>

            <form className="blog-review_form" onSubmit={handleSubmit}>
                <h2 className="blog-review_title">{form.title}</h2>
                <p className="blog-review_note">{form.note}</p>
                <textarea
                    name="comment"
                    className="blog-review_input blog-review_input--textarea"
                    placeholder={form.commentPlaceholder}
                    rows="5"
                    required
                />
                <div className="blog-review_row">
                    <input name="name" className="blog-review_input" type="text" placeholder={form.namePlaceholder} required />
                    <input name="email" className="blog-review_input" type="email" placeholder={form.emailPlaceholder} required />
                </div>
                <label className="blog-review_checkbox">
                    <input className="blog-review_check" type="checkbox" />
                    {form.checkbox}
                </label>
                <button className="blog-review_btn" type="submit">{form.button}</button>
            </form>
        </section>
    );
};

export default BlogReview;