import "./Categories.scss";
import {useState, useEffect} from "react";
import { home } from "../../data.js";
import Card from "../card/Card.jsx";
import SectionTitle from "../sectionTitle/SectionTitle.jsx";
import {Icon} from "@iconify/react";
import {Swiper, SwiperSlide} from "swiper/react";
import {Navigation, } from "swiper/modules";
import "swiper/css";
import { getCategories} from "../../api/categories.js";

const Categories = () => {
    const [categories, setCategories] = useState([]);
    const [error, setError] = useState(null);
    const [products, setProducts] = useState([]);

    useEffect(() => {

        getCategories()
            .then((data) => setCategories(data))
            .catch((err) => setError(err.message));
        fetch("https://dummyjson.com/products?limit=0&select=category,thumbnail")
            .then((res) => res.json())
            .then((data) => setProducts(data.products));
    }, []);
    return (
        <section className="categories">
            <div className="categories_inner container">
                <div className="categories_head">
                    <SectionTitle title={home.categories.title} />
                </div>
                <div className="categories_slider-box">
                    <button className="categories_arrow categories_arrow--prev" type="button" aria-label="Previous products">
                        <Icon icon="solar:alt-arrow-left-outline" />
                    </button>
                    <Swiper
                        className="categories_slider"
                        modules={[Navigation]}
                        slidesPerView={5}
                        spaceBetween={20}
                        breakpoints={{
                            0: { slidesPerView: 2 },
                            576: { slidesPerView: 3 },
                            992: { slidesPerView: 5 },
                            1440: { slidesPerView: 6 },
                        }}
                        navigation={{
                            prevEl: ".categories_arrow--prev",
                            nextEl: ".categories_arrow--next",
                        }}

                    >
                        {categories.map((item) => {
                            const image = products.find((p) => p.category === item.slug)?.thumbnail;
                            return (
                                <SwiperSlide key={item.slug}>
                                    <Card isFull name={item.name} image={image} link={`/shop?category=${item.slug}`} />                                </SwiperSlide>
                            );
                        })}
                    </Swiper>
                    <button className="categories_arrow categories_arrow--next" type="button" aria-label="Next products">
                        <Icon icon="solar:alt-arrow-right-outline" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Categories;

