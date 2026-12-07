import {useState, useEffect,} from "react";
import classNames from "classnames";
import "./Products.scss";
import {useRef} from "react";
import useClickOutside from "../../hooks/useClickOutside.js";
import PageBanner from "../../components/pageBanner/PageBanner.jsx";
import Card from "../../components/card/Card.jsx";
import {getCategories} from "../../api/categories.js";
import {useSearchParams} from "react-router-dom";
import SectionTitle from "../../components/sectionTitle/SectionTitle.jsx";
import useDebounce from "../../hooks/useDebounce.js";

const perPage = 12;

const texts = {
    title: "Shop",
    searchPlaceholder: "Search products...",
    sortOptions: ["Default sorting", "Price: low to high", "Price: high to low"],
    pagination: {prev: "Prev", next: "Next"},
};

const Products = () => {
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const sidebarRef = useRef(null);
    useClickOutside(sidebarRef, () => setIsFilterOpen(false), isFilterOpen);
    const debouncedSearch = useDebounce(search, 500);
    const [searchParams, setSearchParams] = useSearchParams();
    const category = searchParams.get("category") || "All";
    const setCategory = (slug) => {
        setSearchParams(slug === "All" ? {} : {category: slug});
    };
    const [tag, setTag] = useState(null);
    const [brand, setBrand] = useState(null);
    const [priceRange, setPriceRange] = useState(null);
    const [items, setItems] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const topRef = useRef(null);
    const [categories, setCategories] = useState([]);
    const [total, setTotal] = useState(0);
    const toggle = (current, setter, value) =>
        setter(current === value ? null : value);
    const resetFilters = () => {
        setSearch("");
        setCategory("All");
        setTag(null);
        setBrand(null);
        setPriceRange(null);
    };

    const visibleProducts = items.filter((p) => {
        if (category !== "All" && p.category?.toLowerCase() !== category.toLowerCase()) {
            return false
        }
        if (tag && !p.tags?.includes(tag.toLowerCase())) {
            return false
        }
        if (brand && p.brand?.toLowerCase() !== brand.toLowerCase()) {
            return false
        }
        return !(priceRange && (p.price < priceRange.min || p.price >= priceRange.max));

    });

    const totalPages = Math.ceil(total / perPage);

    useEffect(() => {
        setPage(1);
    }, [debouncedSearch, category, tag, brand, priceRange]);
    useEffect(() => {
        getCategories().then((data) => setCategories(data));
    }, []);
    useEffect(() => {
        setIsLoading(true);
        const skip = (page - 1) * perPage;
        const url = debouncedSearch
            ? `https://dummyjson.com/products/search?q=${debouncedSearch}&limit=${perPage}&skip=${skip}`
            : category !== "All"
                ? `https://dummyjson.com/products/category/${category}?limit=${perPage}&skip=${skip}`
                : `https://dummyjson.com/products?limit=${perPage}&skip=${skip}`;
        fetch(url)
            .then((res) => {
                if (!res.ok) throw new Error("Failed to load products");
                return res.json();
            })
            .then((data) => {
                setItems(data.products);
                setTotal(data.total);
            })
            .catch((err) => console.log(err.message))
            .finally(() => setIsLoading(false));
    }, [debouncedSearch, category, page]);
    useEffect(() => {
        topRef.current?.scrollIntoView({behavior: "smooth", block: "start"});
    }, [page]);
    return (
        <div className="products">
            <PageBanner title={texts.title} lastLabel={texts.title}/>
            <div className="products_inner container">
                <div className="products_main">
                    <div className="products_top" ref={topRef}>
                        <button
                            className="products_filter-btn"
                            type="button"
                            onClick={() => setIsFilterOpen(true)}
                        >
                            Filters
                        </button>
                        <p className="products_results">
                            Showing {items.length} of {total} results </p>
                        <select className="products_sort">
                            {texts.sortOptions.map((option) => (
                                <option key={option} value={option}>{option}</option>
                            ))}
                        </select>
                    </div>
                    <div className="products_search products_search--top">
                        <input
                            className="products_search-input"
                            placeholder={texts.searchPlaceholder}
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <button type="button" className="products_search-btn" aria-label="Search">🔍</button>
                    </div>
                    <ul className="products_grid">
                        {isLoading
                            ? Array.from({length: perPage}).map((_, index) => (
                                <li className="products_item" key={index}>
                                    <div className="products_skeleton">
                                        <div className="products_skeleton-img"/>
                                        <div className="products_skeleton-line"/>
                                        <div className="products_skeleton-line products_skeleton-line--short"/>
                                    </div>
                                </li>
                            ))
                            : visibleProducts.map((product) => (

                                <li className="products_item" key={product.id}>
                                    <Card
                                        isFull
                                        id={product.id}
                                        name={product.title}
                                        image={product.thumbnail}
                                        price={product.price}
                                        images={product.images}
                                    />
                                </li>
                            ))}
                    </ul>

                    {visibleProducts.length === 0 && (
                        <p className="products_empty">No products found. Try removing a filter.</p>
                    )}

                    <div className="products_pagination">
                        <button
                            className="products_page-btn"
                            disabled={page === 1}
                            onClick={() => setPage(page - 1)}
                        >
                            {texts.pagination.prev}
                        </button>
                        <span className="products_page-info">{page} / {totalPages}</span>
                        <button
                            className="products_page-btn"
                            disabled={page === totalPages || totalPages === 0}
                            onClick={() => setPage(page + 1)}
                        >
                            {texts.pagination.next}
                        </button>
                    </div>
                </div>

                <aside ref={sidebarRef}
                       className={classNames("products_sidebar", {"products_sidebar--open": isFilterOpen})}>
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
                            placeholder={texts.searchPlaceholder}
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}

                        />
                        <button type="button" className="products_search-btn" aria-label="Search">🔍</button>
                    </div>

                    <div className="products_block">
                        <SectionTitle title="Categories" isColumn/>
                        <ul className="products_list">
                            {[{slug: "All", name: "All"}, ...categories].map((item) => (
                                <li className="products_list-item" key={item.slug}>
                                    <button
                                        className={classNames("products_link", {"products_link--active": category === item.slug})}
                                        onClick={() => setCategory(item.slug)}
                                    >
                                        {item.name}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="products_block">
                        {/*<SectionTitle title={tags.title} isColumn />*/}
                        {/*<ul className="products_list">*/}
                        {/*    {tags.items.map((item) => (*/}
                        {/*        <li className="products_list-item" key={item}>*/}
                        {/*            <button*/}
                        {/*                className={classNames("products_link", { "products_link--active": tag === item })}*/}
                        {/*                onClick={() => toggle(tag, setTag, item)}*/}
                        {/*            >*/}
                        {/*                {item}*/}
                        {/*            </button>*/}
                        {/*        </li>*/}
                        {/*    ))}*/}
                        {/*</ul>*/}
                    </div>

                    <div className="products_block">
                        {/*<SectionTitle title={brands.title} isColumn />*/}
                        {/*<ul className="shop_list">*/}
                        {/*    {brands.items.map((item) => (*/}
                        {/*        <li className="products_list-item" key={item}>*/}
                        {/*            <button*/}
                        {/*                className={classNames("products_link", { "products_link--active": brand === item })}*/}
                        {/*                onClick={() => toggle(brand, setBrand, item)}*/}
                        {/*            >*/}
                        {/*                {item}*/}
                        {/*            </button>*/}
                        {/*        </li>*/}
                        {/*    ))}*/}
                        {/*</ul>*/}
                    </div>

                    <div className="products_block">
                        {/*<SectionTitle title={price.title} isColumn />*/}
                        {/*<ul className="products_list">*/}
                        {/*    {price.items.map((range) => (*/}
                        {/*        <li className="products_list-item" key={range.label}>*/}
                        {/*            <button*/}
                        {/*                className={classNames("products_link", {*/}
                        {/*                    "products_link--active": priceRange?.label === range.label,*/}
                        {/*                })}*/}
                        {/*                onClick={() =>*/}
                        {/*                    setPriceRange(priceRange?.label === range.label ? null : range)*/}
                        {/*                }*/}
                        {/*            >*/}
                        {/*                {range.label}*/}
                        {/*            </button>*/}
                        {/*        </li>*/}
                        {/*    ))}*/}
                        {/*</ul>*/}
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