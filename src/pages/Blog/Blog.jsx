import "./Blog.css"
import BlogCard from "../../components/Blogs/BlogCard"
import img1 from "../../../public/tablet-and-computers.jpg"
import img2 from "../../../public/printer-in-modern.jpg"
import img3 from "../../../public/house-interior.jpg"
import img4 from "../../../public/printers-text-white-color.jpg"
import img5 from "../../../public/empty-office.jpg"
import img6 from "../../../public/architectural-technical.jpg"
function Blog() {
    return <div className="cnt">
        <div className="up-part">
            <p className="up-part-p1">Our Blog</p>
            <p className="up-part-p2">Lates Blog & Articles</p>
            <p className="up-part-p3"> Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua veniam.</p>
        </div>
        <div>
            <BlogCard img = {img1}  />
        </div>

    </div>
}
export default Blog