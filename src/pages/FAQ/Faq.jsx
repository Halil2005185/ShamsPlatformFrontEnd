import "./Faq.css";
import "../../styles/global.css";
import Subscribe from "../../components/Subscribe/Subscribe.jsx";
import { Link } from "react-router-dom";

import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import Blogcard from "../../components/Blogs/BlogCard";

import img1 from "../../../public/tablet-and-computers.jpg";
import img2 from "../../../public/printer-in-modern.jpg";
import img3 from "../../../public/house-interior.jpg";
const Blog_cardd = [
  { id: 1, img: img1, title: "عنوان المقال 1", text: "هذا نص تعريفي قصير..." },
  { id: 2, img: img2, title: "عنوان المقال 2", text: "هذا نص تعريفي قصير..." },
  { id: 3, img: img3, title: "عنوان المقال 3", text: "هذا نص تعريفي قصير..." },
];
const TotalPersonRate = [
  {
    id: 1,
    img,
    title: "Client",
    name: "Halil",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor inci dunt ut labore et dolore magna eiusmod.",
  },
  {
    id: 2,
    img,
    title: "Client",
    name: "Arwa",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor inci dunt ut labore et dolore magna eiusmod.",
  },
  {
    id: 3,
    img,
    title: "Client",
    name: "Sami",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor inci dunt ut labore et dolore magna eiusmod.",
  },
  {
    id: 4,
    img,
    title: "Client",
    name: "Lujain",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor inci dunt ut labore et dolore magna eiusmod.",
  },
  {
    id: 5,
    img,
    title: "Client",
    name: "sheyma",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor inci dunt ut labore et dolore magna eiusmod.",
  },
  {
    id: 6,
    img,
    title: "Client",
    name: "maha",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor inci dunt ut labore et dolore magna eiusmod.",
  },
];

function FAQ_card({ card_text, card_body }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`cardd ${open ? "open" : ""}`}>
      <header
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="card_header flex"
      >
        <span className="card_text">{card_text}</span>
        <span className="iconn">{open ? <FaMinus /> : <FaPlus />}</span>
      </header>

      {open && (
        <div className="card_body">
          <p>{card_body}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  return (
    <div className="faaq ">
      <div className="FAQ-header">
        <div className="flex ">
          <div className="faqtext">
            <h3>الاسئله الشائعه</h3>
            <p> في معهد شمس لكل سؤال جواب</p>
          </div>
          <div className="Faqimg"></div>
        </div>
      </div>
      <div className="question container flex">
        <div className="question_text">
          <h4>الاسئله الشائعة</h4>
          <h2>سؤال ذو صلة</h2>
          <p>
            في هذا القسم تجد إجابات مختصرة وواضحة لأكثر الأسئلة شيوعًا حول في
            هذا القسم تجد إجابات مختصرة وواضحة لأكثر الأسئلة شيوعًا حول الكورسات
            وطريقة التعلم، لمساعدتك على فهم كل ما تحتاجه بسهولة.
          </p>
          <div className="coard_contanier">
            <FAQ_card
              card_text="ما هي متطلبات القبول؟"
              card_body="للتسجيل في دوراتنا، تحتاج فقط إلى معرفة أساسية باستخدام الحاسوب ورغبة قوية في التعلّم.  
وبعض البرامج المتقدمة قد تتطلب خبرة سابقة، وسيتم توضيح ذلك بشكل واضح ضمن تفاصيل كل دورة."
            />
            <FAQ_card
              card_text="ما هي متطلبات القبول؟"
              card_body="للتسجيل في دوراتنا، تحتاج فقط إلى معرفة أساسية باستخدام الحاسوب ورغبة قوية في التعلّم.  
وبعض البرامج المتقدمة قد تتطلب خبرة سابقة، وسيتم توضيح ذلك بشكل واضح ضمن تفاصيل كل دورة."
            />
            <FAQ_card
              card_text="ما هي متطلبات القبول؟"
              card_body="للتسجيل في دوراتنا، تحتاج فقط إلى معرفة أساسية باستخدام الحاسوب ورغبة قوية في التعلّم.  
وبعض البرامج المتقدمة قد تتطلب خبرة سابقة، وسيتم توضيح ذلك بشكل واضح ضمن تفاصيل كل دورة."
            />
            <FAQ_card
              card_text="ما انا    هي متطلبات القبول؟"
              card_body="للتسجيل في دوراتنا، تحتاج فقط إلى معرفة أساسية باستخدام الحاسوب ورغبة قوية في التعلّم.  
وبعض البرامج المتقدمة قد تتطلب خبرة سابقة، وسيتم توضيح ذلك بشكل واضح ضمن تفاصيل كل دورة."
            />
          </div>
        </div>
        <div className="question_img">
          <img src="/public/faq-AUCVSV9-800x962.png" alt="" />
        </div>
      </div>
      <div className="courserqs container">
        <SectionTitle
          subTitle="أعطنا رأيك "
          mainTitle="هل تريد الكتابة عن تصميم ثلاثي الأبعاد؟"
          description=". نقدّم لك مساحة لمشاركة أفكارك وتجاربك في مجال التصميم الثلاثي الأبعاد.
      يمكنك كتابة مقالات قصيرة، مشاريعك، أو ملاحظاتك حول هذا المجال."
        />
        <Link className="button-style" to="/Contact">
          تواصل معنا
        </Link>
      </div>
      <div className="Testimonial">
        <div className="Testimonial-left">
          <p className="Testimonial-p1">شهادة العملاء</p>
          <p className="Testimonial-p2">رأي عملائنا</p>
          <p className="Testimonial-p3">
            خدمة مميزة وجودة عالية جعلت تجربتنا أفضل مما توقّعنا.
          </p>
          <Link className="ReadMore" to={"/"}>
            اقرأ المزيد
          </Link>
        </div>
        <div className="Testimonial-right">
          <Swiper
            className="my-swiper"
            slidesPerView="auto"
            spaceBetween={25}
            loop={true}
            freeMode={true}
          >
            {TotalPersonRate.map((person) => (
              <SwiperSlide key={person.id}>
                <PersonRate
                  img={person.img}
                  name={person.name}
                  text={person.text}
                  title={person.title}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
      <div className="bolg_header_text">
        <SectionTitle
          subTitle="مدونتنا "
          mainTitle="آخر المقالات والأخبار"
          description=".نقدّم لك مجموعة من المقالات والأفكار التي نسلّط فيها الضوء على أحدث مشاريعنا،
تجارب عملائنا، وأهم المعلومات في مجالات التصميم، التكنولوجيا، ريادة الأعمال، وغيرها.
تصفّح آخر التحديثات وتعرّف على المزيد."
        />
      </div>
      <div className="blog-section container">
        <div className="down-card">
          {Blog_cardd.map((card) => (
            <Link to={`/pages/Blog/BlogCard/${card.id}`}>
              <Blogcard
                key={card.id}
                img={card.img}
                title={card.title}
                text={card.text}
              />
            </Link>
          ))}
        </div>
      </div>{" "}
      {/*Subscribe component */}
      <Subscribe />
    </div>
  );
}
