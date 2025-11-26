import "./BlogCard.css"
import { FaArrowRight } from "react-icons/fa";


function BlogCard({ img }) {

    return <div className="BlogCard">
        <div className="BlogDiv1">
            <img src={img} alt="" className="imgCard" />
            <p className="BlogCard-p1">Funding</p>
        </div>
        <p className="BlogCard-p2">What Are The Most Notable Differences Between 2d Design & 3d Design?</p>
        <p className="BlogCard-p3">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna...</p>
        <div className="BlogDiv2">
            <FaArrowRight className="ArrowIcon"/>
            <p className="BlogCard-p4">Read More</p>

        </div>
    </div>
}
export default BlogCard