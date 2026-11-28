import { useEffect } from "react";

const useClickOutside = (ref, onOutside, isActive = true) => {
    useEffect(() => {
        if (!isActive) return;

        const handleClick = (e) => {
            if (ref.current && !ref.current.contains(e.target)) {
                onOutside();
            }
        };

        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, [ref, onOutside, isActive]);
};

export default useClickOutside;