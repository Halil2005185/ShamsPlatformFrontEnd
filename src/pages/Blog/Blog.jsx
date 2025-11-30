import "./Blog.css"
import BlogCard from "../../components/Blogs/BlogCard"
import img1 from "../../../public/tablet-and-computers.jpg"
import img2 from "../../../public/printer-in-modern.jpg"
import img3 from "../../../public/house-interior.jpg"
import img4 from "../../../public/printers-text-white-color.jpg"
import img5 from "../../../public/empty-office.jpg"
import img6 from "../../../public/architectural-technical.jpg"
import { Link } from "react-router-dom"
import { useEffect } from "react"
const BlogsCard = [
    { id: 1, img: img1, title: " عنوان المقال يظهر هنا ", text: "هذا نص تعريفي قصير يوضّح فكرة المقال أو المشروع، ويمكنك تعديله ليعبّر عن المحتوى الحقيقي بشكل واضح وسريع. " },
    { id: 2, img: img2, title: " عنوان المقال يظهر هنا ", text: "هذا نص تعريفي قصير يوضّح فكرة المقال أو المشروع، ويمكنك تعديله ليعبّر عن المحتوى الحقيقي بشكل واضح وسريع. " },
    { id: 3, img: img3, title: " عنوان المقال يظهر هنا ", text: "هذا نص تعريفي قصير يوضّح فكرة المقال أو المشروع، ويمكنك تعديله ليعبّر عن المحتوى الحقيقي بشكل واضح وسريع. " },
    { id: 4, img: img4, title: " عنوان المقال يظهر هنا ", text: "هذا نص تعريفي قصير يوضّح فكرة المقال أو المشروع، ويمكنك تعديله ليعبّر عن المحتوى الحقيقي بشكل واضح وسريع. " },
    { id: 5, img: img5, title: " عنوان المقال يظهر هنا ", text: "هذا نص تعريفي قصير يوضّح فكرة المقال أو المشروع، ويمكنك تعديله ليعبّر عن المحتوى الحقيقي بشكل واضح وسريع. " },
    { id: 6, img: img6, title: " عنوان المقال يظهر هنا ", text: "هذا نص تعريفي قصير يوضّح فكرة المقال أو المشروع، ويمكنك تعديله ليعبّر عن المحتوى الحقيقي بشكل واضح وسريع. " },
]

function Blog() {
    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    }, [])
    return <div className="cnt">
        <div className="up-part">
            <p className="up-part-p1">مدوّنتنا</p>
            <p className="up-part-p2">آخر المقالات والأخبار</p>
            <p className="up-part-p3">نقدّم لك مجموعة من المقالات والأفكار التي نسلّط فيها الضوء على أحدث مشاريعنا، تجارب عملائنا، وأهم المعلومات في مجالات التصميم، التكنولوجيا، ريادة الأعمال، وغيرها. تصفّح آخر التحديثات وتعرّف على المزيد.</p>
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