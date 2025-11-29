import { Link } from "react-router-dom";
import "./InformationAboutTheWeb.css";
import { CardPage } from "../InformationAboutTheWeb/Information";
import {
  FaCalendar,
  FaPhone,
  FaEnvelope,
  FaArrowRight,
  FaCheck,
  FaFacebookF,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";
import { FaLocationDot, FaXTwitter } from "react-icons/fa6";
import Planet from "../../../public/download.jpg";
import { useParams } from "react-router-dom";

function InformationAboutTheWeb() {
  const { id } = useParams();
  const PageId = Number(id);
  const date = new Date();
  const CurentDate = `${date.getDate()}-${
    date.getMonth() + 1
  }-${date.getFullYear()}`;

  return (
    <>
      <div className="Halil-InformationDiv">
        <div className="Right-div">
          <div className="Rt-1">
            <p className="p p-1">Recent News</p>
            {CardPage.map((card) => {
              const Div = (
                <div>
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
              );
              if (card.id <= 3) {
                return Div;
              }
            })}
          </div>
          <div className="bgForRightDiv">
            <div className="Rt-2 Right-div2">
              <p className="p Rt-p1">Try Our Services</p>
              <p className="p Rt-p2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
                tellus, luctus nec ullamcorper mattis pulvinar.
              </p>
              <div className="Right-div3">
                <div className="Right-div4">
                  <FaLocationDot />
                  <p className="p Rt-p3">Hasan Kalyoncu University</p>
                </div>
                <div className="Right-div4">
                  <FaPhone />
                  <p className="p Rt-p4">(+62) 123-321-543</p>
                </div>
                <div className="Right-div4">
                  <FaEnvelope />
                  <p className="p Rt-p5">madesign@support.com</p>
                </div>
              </div>
            </div>
          </div>
          <div className="Rt-3 Right-div5">
            <p className="Rt-p6">Categories</p>
            <div className=" Right-div6">
              <Link className="Link Right-div7">
                <FaArrowRight className="arrow" />
                <p className="Link-p">Technology</p>
              </Link>
              <Link className="Link Right-div8">
                <FaArrowRight className="arrow" />
                <p className="Link-p">Sketch</p>
              </Link>
              <Link className="Link Right-div9">
                <FaArrowRight className="arrow" />
                <p className="Link-p">Project</p>
              </Link>
              <Link className="Link Right-div10">
                <FaArrowRight className="arrow" />
                <p className="Link-p">Funding</p>
              </Link>
              <Link className="Link Right-div11">
                <FaArrowRight className="arrow" />
                <p className="Link-p">Design</p>
              </Link>
            </div>
          </div>
        </div>
        <div className="bgForRightDiv">
          <div className="Rt-1 Right-div2">
            <p className="p Rt-p1">Try Our Services</p>
            <p className="p Rt-p2">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
              tellus, luctus nec ullamcorper mattis pulvinar.
            </p>
            <div className="Right-div3">
              <div className="Right-div4">
                <FaLocationDot />
                <p className="p Rt-p3">Hasan Kalyoncu University</p>
              </div>
              <div className="Right-div4">
                <FaPhone />
                <p className="p Rt-p4">(+62) 123-321-543</p>
              </div>
              <div className="Right-div4">
                <FaEnvelope />
                <p className="p Rt-p5">madesign@support.com</p>
              </div>
            </div>
          </div>
        </div>
        <div className="Rt-1 Right-div5">
          <p className="Rt-p6">Categories</p>
          <div className=" Right-div6">
            <Link className="Link Right-div7">
              <FaArrowRight className="arrow" />
              <p className="Link-p">Technology</p>
            </Link>
            <Link className="Link Right-div8">
              <FaArrowRight className="arrow" />
              <p className="Link-p">Sketch</p>
            </Link>
            <Link className="Link Right-div9">
              <FaArrowRight className="arrow" />
              <p className="Link-p">Project</p>
            </Link>
            <Link className="Link Right-div10">
              <FaArrowRight className="arrow" />
              <p className="Link-p">Funding</p>
            </Link>
            <Link className="Link Right-div11">
              <FaArrowRight className="arrow" />
              <p className="Link-p">Design</p>
            </Link>
          </div>
        </div>
      </div>
      <div className="Left-div">
        <div>
          {" "}
          {CardPage.map((card) => {
            const content = (
              <div className="Main-Left">
                <p className="Left-p1">{card.title}</p>
                <p className="Left-p2">{card.text}</p>
                <img
                  className="Left-img"
                  src={card.img}
                  width={"250px"}
                  alt=""
                />
                <p className="Left-p3">{card.text2}</p>
                <p className="Left-p4">{card.text3}</p>
              </div>
            );
            return card.id == PageId ? content : "";
          })}
        </div>
        <div>
          <div className="Left-plan-div">
            <img src={Planet} className="planet-img" alt="img" />
            <div className="Left-plan-div-1">
              <p className="Left-plan-p-1">
                We Offer Everything About 3D Design
              </p>
              <div className="Left-plan-div-2">
                <div className="Left-plan-div-3">
                  <FaCheck className="icon" />
                  <p>Trusted Platform</p>
                </div>
                <div className="Left-plan-div-3">
                  <FaCheck className="icon" />
                  <p>Multi Purpose</p>
                </div>
                <div className="Left-plan-div-3">
                  <FaCheck className="icon" />
                  <p>Document Manage</p>
                </div>
                <div className="Left-plan-div-3">
                  <FaCheck className="icon" />
                  <p>Security Ensured</p>
                </div>
                <div className="Left-plan-div-3">
                  <FaCheck className="icon" />
                  <p>Real Interactions</p>
                </div>
                <div className="Left-plan-div-3">
                  <FaCheck className="icon" />
                  <p>User Experience</p>
                </div>
              </div>
            </div>
          </div>
          <div className="Left-down-div1">
            <p className="Left-down-p-1">
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur. Excepteur sint occaecat cupidatat non proident,
              sunt in culpa qui officia deserunt mollit anim id est laborum. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
            <div className="Left-down-div2">
              <p className="Left-down-p-2">
                Tags : <span className="Left-down-span">Project </span>
              </p>
              <div className="Left-down-div3">
                <p className="Left-down-p-3"> : Share This </p>
                <div className="Left-down-div4">
                  <a href="">
                    {" "}
                    <FaFacebookF />
                  </a>
                  <a href="">
                    {" "}
                    <FaXTwitter />
                  </a>
                  <a href="">
                    <FaLinkedinIn />
                  </a>
                  <a href="">
                    {" "}
                    <FaWhatsapp />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <hr />
        <div className="Left-Connect">
          <p className="Left-Connect-p1">Leave a Reply</p>
          <p className="Left-Connect-p2">
            Your email address will not be published. Required fields are marked
            *
          </p>
          <form>
            <div className="form-div">
              <label className="form-div-label" htmlFor="comment">
                Comment *
              </label>
              <textarea
                className="textArea"
                name="comment"
                id="comment"
              ></textarea>
            </div>
            <div className="form-div">
              <label className="form-div-label" htmlFor="Name">
                Name *
              </label>
              <input className="Name" type="text" id="Name" />
            </div>
            <div className="form-div">
              <label className="form-div-label" htmlFor="email">
                Email *
              </label>
              <input className="Email" type="email" id="email" />
            </div>
            <div className="form-div">
              <label className="form-div-label" htmlFor="Website">
                Website{" "}
              </label>
              <input className="Website" type="Website" id="Website" />
            </div>
          </form>
          <div>
            <div className="CheckBox">
              <p className="CheckBox-p">
                Save my name, email, and website in this browser for the next
                time I comment.
              </p>
              <input type="checkbox" />
            </div>
            <button className="CheckBox-Link">
              <p className="CheckBox-Link-p">Post Comment</p>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
export default InformationAboutTheWeb;
