import  { useState, useEffect } from "react";
import classNames from "classnames";
import { shop, products } from "../../data.js";
import "./Products.scss";
import { useRef } from "react";
import useClickOutside from "../../hooks/useClickOutside.js";
import PageBanner from "../../components/pageBanner/PageBanner.jsx";
import Card from "../../components/card/Card.jsx";
import SectionTitle from "../../components/sectionTitle/SectionTitle.jsx";
const perPage = 12;

const Products = () => {
    const { categories, tags, brands, price } = shop.sidebar;
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const sidebarRef = useRef(null);
    useClickOutside(sidebarRef, () => setIsFilterOpen(false), isFilterOpen);
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [tag, setTag] = useState(null);
    const [brand, setBrand] = useState(null);
    const [priceRange, setPriceRange] = useState(null);

    const toggle = (current, setter, value) =>
        setter(current === value ? null : value);
    const resetFilters = () => {
        setSearch("");
        setCategory("All");
        setTag(null);
        setBrand(null);
        setPriceRange(null);
    };

    const visibleProducts = products.filter((p) => {
        if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
        if (category !== "All" && p.category?.toLowerCase() !== category.toLowerCase()) return false;
        if (tag && !p.tags?.includes(tag.toLowerCase())) return false;
        if (brand && p.brand?.toLowerCase() !== brand.toLowerCase()) return false;
        if (priceRange && (p.price < priceRange.min || p.price >= priceRange.max)) return false;
        return true;
    });

    const totalPages = Math.ceil(visibleProducts.length / perPage);
    const start = (page - 1) * perPage;
    const pageProducts = visibleProducts.slice(start, start + perPage);

    useEffect(() => {
        setPage(1);
    }, [search, category, tag, brand, priceRange]);

    return (
        <div className="products">
            <PageBanner title={shop.title} lastLabel={shop.title} />
            <div className="products_inner container">
                <div className="products_main">
                    <div className="products_top">
                        <button
                            className="products_filter-btn"
                            type="button"
                            onClick={() => setIsFilterOpen(true)}
                        >
                            Filters
                        </button>
                        <p className="products_results">
                            Showing {visibleProducts.length} of {products.length} results
                        </p>
                        <select className="products_sort">
                            {shop.sortOptions.map((option) => (
                                <option key={option} value={option}>{option}</option>
                            ))}
                        </select>
                    </div>
                    <div className="products_search products_search--top">
                        <input
                            className="products_search-input"
                            placeholder={shop.searchPlaceholder}
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <button type="button" className="products_search-btn" aria-label="Search">🔍</button>
                    </div>
                    <ul className="products_grid">
                        {pageProducts.map((product) => (
                            <li className="products_item" key={product.id}>
                                <Card
                                    isFull
                                    id={product.id}
                                    image={product.image}
                                    name={product.name}
                                    price={product.price}
                                    oldPrice={product.oldPrice}
                                />
                            </li>
                        ))}
                    </ul>

                    {pageProducts.length === 0 && (
                        <p className="products_empty">No products found. Try removing a filter.</p>
                    )}

                    <div className="products_pagination">
                        <button
                            className="products_page-btn"
                            disabled={page === 1}
                            onClick={() => setPage(page - 1)}
                        >
                            {shop.pagination.prev}
                        </button>
                        <span className="products_page-info">{page} / {totalPages}</span>
                        <button
                            className="products_page-btn"
                            disabled={page === totalPages || totalPages === 0}
                            onClick={() => setPage(page + 1)}
                        >
                            {shop.pagination.next}
                        </button>
                    </div>
                </div>

                <aside ref={sidebarRef}
                       className={classNames("products_sidebar", { "products_sidebar--open": isFilterOpen })}>
                    <button
                        className="products_close"
                        type="button"
                        aria-label="Close filters"
                        onClick={() => setIsFilterOpen(false)}
                    >
                        ✕
                    </button>
                    <div className="products_search products_search--side">
                        <input
                            className="products_search-input"
                            placeholder={shop.searchPlaceholder}
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <button type="button" className="products_search-btn" aria-label="Search">🔍</button>
                    </div>

                    <div className="products_block">
                        <SectionTitle title={categories.title} isColumn />
                        <ul className="products_list">
                            {categories.items.map((item) => (
                                <li className="products_list-item" key={item}>
                                    <button
                                        className={classNames("products_link", { "products_link--active": category === item })}
                                        onClick={() => setCategory(category === item ? "All" : item)}
                                    >
                                        {item}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="products_block">
                        <SectionTitle title={tags.title} isColumn />
                        <ul className="products_list">
                            {tags.items.map((item) => (
                                <li className="products_list-item" key={item}>
                                    <button
                                        className={classNames("products_link", { "products_link--active": tag === item })}
                                        onClick={() => toggle(tag, setTag, item)}
                                    >
                                        {item}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="products_block">
                        <SectionTitle title={brands.title} isColumn />
                        <ul className="shop_list">
                            {brands.items.map((item) => (
                                <li className="products_list-item" key={item}>
                                    <button
                                        className={classNames("products_link", { "products_link--active": brand === item })}
                                        onClick={() => toggle(brand, setBrand, item)}
                                    >
                                        {item}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="products_block">
                        <SectionTitle title={price.title} isColumn />
                        <ul className="products_list">
                            {price.items.map((range) => (
                                <li className="products_list-item" key={range.label}>
                                    <button
                                        className={classNames("products_link", {
                                            "products_link--active": priceRange?.label === range.label,
                                        })}
                                        onClick={() =>
                                            setPriceRange(priceRange?.label === range.label ? null : range)
                                        }
                                    >
                                        {range.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <button className="products_reset" onClick={resetFilters}>
                        Reset filters
                    </button>
                </aside>
            </div>
        </div>
    );
};

export default Products;