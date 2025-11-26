import "./Blog.css"
import BlogCard from "../../components/Blogs/BlogCard"
import img1 from "../../../public/tablet-and-computers.jpg"
import img2 from "../../../public/printer-in-modern.jpg"
import img3 from "../../../public/house-interior.jpg"
import img4 from "../../../public/printers-text-white-color.jpg"
import img5 from "../../../public/empty-office.jpg"
import img6 from "../../../public/architectural-technical.jpg"
import { Link } from "react-router-dom"

const BlogsCard = [
    { id: 1, img: img1, title: " Lorem ipsum dolor sit amet ", text: "Lorem ip, adipisicing elit. Vel " },
    { id: 2, img: img2, title: " Lorem ipsum dolor sit amet ", text: "Lorem ip, adipisicing elit. Vel " },
    { id: 3, img: img3, title: " Lorem ipsum dolor sit amet ", text: "Lorem ip, adipisicing elit. Vel " },
    { id: 4, img: img4, title: " Lorem ipsum dolor sit amet ", text: "Lorem ip, adipisicing elit. Vel " },
    { id: 5, img: img5, title: " Lorem ipsum dolor sit amet ", text: "Lorem ip, adipisicing elit. Vel " },
    { id: 6, img: img6, title: " Lorem ipsum dolor sit amet ", text: "Lorem ip, adipisicing elit. Vel " },
]
function Blog() {
    return <div className="cnt">
        <div className="up-part">
            <p className="up-part-p1">Our Blog</p>
            <p className="up-part-p2">Lates Blog & Articles</p>
            <p className="up-part-p3"> Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua veniam.</p>
        </div>
        <div className="down-card">
            {BlogsCard.map((card) =>
                <Link to={`/pages/Blog/BlogCard/${card.id}`}>
                    <BlogCard key={card.id} img={card.img} title={card.title} text={card.text} />
                </Link>
            )}
        </div>
    </div>
}
export default Blog