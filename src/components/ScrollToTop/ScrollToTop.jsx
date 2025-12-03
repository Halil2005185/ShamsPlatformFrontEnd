import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";
import "../ScrollToTop/SCrollToTop.css";

function ScrollToTop() {
    const [showButton, setShowButton] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 200) {
                setShowButton(true);
            } else {
                setShowButton(false);
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <>
            <div
                className={`Halil-scrollTop ${showButton ? "right15" : "right-15"}`}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
                <FaArrowUp />
            </div >
            
        </>
    );
}

export default ScrollToTop;
