import { Link, useParams } from "react-router-dom"
import "./InformationAboutTheWeb.css"
import { CardPage } from "../InformationAboutTheWeb/Information"
import { FaCalendar } from "react-icons/fa";


useParams
function InformationAboutTheWeb() {
    const { id } = useParams();
    const PageId = Number(id);
    const date = new Date();
    const CurentDate = `${date.getDate()}-${date.getMonth() + 1}-${date.getFullYear()}`


    return <div className="InformationDiv">

        <h1>
            <span>Post Number :</span>
            {PageId}
        </h1>
        <div className="Right-div">
            <div className="Rt-1">
                <p className="p p-1">Recent News</p>
                {CardPage.map((card) => {
                    const Div = <div>
                        <Link to={`/pages/Blog/BlogCard/${card.id}`}>
                            <div className="Card-div-1">
                                <img className="CardImg" src={card.img} alt="Photo" />
                                <div className="Card-div-2">
                                    <p className="p p-2">{card.title}</p>
                                    <div className="Card-div-3">
                                        <p className="p p-3">{CurentDate}</p>
                                        <FaCalendar />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </div>
                    if (card.id <= 3) { 
                        return Div
                    }
                })}
            </div>
            <div className="Rt-1"></div>
            <div className="Rt-1"></div>
        </div>
        <div className="Left-div">

        </div>

    </div>
}
export default InformationAboutTheWeb