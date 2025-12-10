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
import ShareOpinionCard from "../../components/shareOpinionCard/ShareOpinionCard.jsx";
const Blog_cardd = [
  {
    id: 1,
    img: img1,
    title: "أساسيات التعلّم الذاتي",
    text: "مقال يقدم نظرة شاملة حول كيف تبدأ رحلتك التعليمية خطوة بخطوة وبأسلوب مبسط.",
  },

  {
    id: 2,
    img: img2,
    title: "طرق فعّالة لتنظيم وقت الدراسة",
    text: "تعرف على أفضل الأساليب والطرق التي تساعدك على إدارة وقتك وتحسين إنتاجيتك في التعلم.",
  },

  {
    id: 3,
    img: img3,
    title: "كيف تختار الدورة المناسبة لك؟",
    text: "مقال يشرح أهم المعايير التي تساعدك في اختيار الدورة المناسبة حسب مستواك واهتماماتك.",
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
              card_body="لا توجد متطلبات صعبة، يكفي أن تمتلك جهازًا متصلًا بالإنترنت ورغبة في التعلم. بعض الدورات قد تحتاج معرفة أساسية بسيطة حسب المجال."
            />
            <FAQ_card
              card_text=" هل أحصل على شهادة عند إكمال الدورة؟ "
              card_body="نعم، ستحصل على شهادة إلكترونية بعد الانتهاء من جميع الدروس واجتياز الاختبار النهائي إن وجد."
            />
            <FAQ_card
              card_text="كم تستغرق مدة الدورة؟"
              card_body="تختلف المدة حسب محتوى الدورة، لكن معظم الدورات تتراوح بين 3 إلى 8 أسابيع، ويمكنك التعلم بالسرعة التي تناسبك."
            />
            <FAQ_card
              card_text=" هل يمكنني استعادة أموالي؟"
              card_body="نعم، نوفر نظام ضمان استعادة الأموال خلال 14 يومًا إذا لم تكن الدورة مناسبة لك."
            />
          </div>
        </div>
        <div className="question_img">
          <img src="/public/faq-AUCVSV9-800x962.png" alt="" />
        </div>
      </div>

      <ShareOpinionCard />
      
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
    </div>
  );
}
