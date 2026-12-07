import {  home } from "../../data.js";
import './BestSellers.scss';
import {Swiper, SwiperSlide} from "swiper/react";
import {Navigation, } from "swiper/modules";
import {Icon} from "@iconify/react";
import "swiper/css";
import { useState, useEffect } from "react";
import Card from "../card/Card.jsx";
import SectionTitle from "../sectionTitle/SectionTitle.jsx";

const BestSellers = ({ title = home.bestSelling.title, isSlider = true, url = "https://dummyjson.com/products?sortBy=rating&order=desc&limit=10" }) => {
    const [bestItems, setBestItems] = useState([]);

    useEffect(() => {
        fetch(url)
            .then((res) => res.json())
            .then((data) => setBestItems(data.products));
    }, []);

    return (
        <section className="best-sellers">
            <div className="best-sellers_inner container">
                <div className="best-sellers_head">
                    <SectionTitle title={title} />
                </div>
                {isSlider ? (
                <div className="best-sellers_slider-box">
                <button className="best-sellers_arrow best-sellers_arrow--prev" type="button" aria-label="Previous products">
                    <Icon icon="solar:alt-arrow-left-outline" />
                </button>
                <Swiper
                    className="best-sellers_slider"
                    modules={[Navigation]}
                    slidesPerView={5}
                    spaceBetween={20}
                    breakpoints={{
                        0: { slidesPerView: 2 },
                        576: { slidesPerView: 3 },
                        992: { slidesPerView: 4 },
                        1440: { slidesPerView: 5 },
                    }}
                    navigation={{
                        prevEl: ".best-sellers_arrow--prev",
                        nextEl: ".best-sellers_arrow--next",
                    }}

                >
                    {bestItems.map((item) => (
                        <SwiperSlide key={item.id}>
                            <Card isFull id={item.id} image={item.thumbnail} name={item.title} price={item.price} />
                        </SwiperSlide>
                    ))}
                </Swiper>

                <button className="best-sellers_arrow best-sellers_arrow--next" type="button" aria-label="Next products">
                    <Icon icon="solar:alt-arrow-right-outline" />
                </button>
                </div>): (
                    <ul className="best-sellers_grid">
                        {bestItems.map((item) => (
                            <li className="best-sellers_item" key={item.id}>
                                <Card isFull id={item.id} image={item.thumbnail} name={item.title} price={item.price} />
                            </li>
                        ))}
                    </ul>
                )}

            </div>
        </section>
    );
};

export default BestSellers;

