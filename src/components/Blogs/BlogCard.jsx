import "./BlogCard.css"
import { FaArrowRight } from "react-icons/fa";


function BlogCard({ img, title, text }) {

    return <div className="BlogCard">
        <div className="BlogDiv1">
            <img src={img} alt="" className="imgCard" />
            <p className="BlogCard-p1">Funding</p>
        </div>
        <p className="BlogCard-p2">{title}</p>
        <p className="BlogCard-p3">{text}</p>
        <div className="BlogDiv2">
            <FaArrowRight className="ArrowIcon" />
            <p className="BlogCard-p4">Read More</p>
        </div>
    </div>
}
export default BlogCard