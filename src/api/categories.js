let categoriesPromise = null
export const getCategories = () => {
    if(!categoriesPromise){
        categoriesPromise = fetch("https://dummyjson.com/products/categories")
            .then((res) => {
                if(!res.ok) throw new Error("Category not found");
                return res.json()
            })
    }
    return categoriesPromise;
}