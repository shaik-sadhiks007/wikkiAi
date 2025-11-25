import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        // If there's a hash, scroll to that element
        if (hash) {
            const element = document.querySelector(hash);
            if (element) {
                // Small delay to ensure the page has rendered
                setTimeout(() => {
                    element.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                    });
                }, 100);
                return;
            }
        }
        
        // Otherwise, scroll to top
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "smooth",
        });
    }, [pathname, hash]);

    return null;
}

