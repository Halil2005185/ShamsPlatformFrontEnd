import GirlImg from "../../../../public/teamGirlProfile-removebg-preview.png";
import img from "../../../../public/handsome-guy.jpg";
import {
  FaRegEnvelope,
  FaMobileAlt,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";

export const GroubMb = [
  {
    id: 1,
    img,
    title: "خليل",
    text: "يعمل على تطوير منصّة شمس ويهتم ببناء الواجهات البرمجية وتحسين تجربة المستخدم. يركز على كتابة كود نظيف وسهل التطوير.",
    gender: "male",
    icons: [
      { type: "instagram", url: "https://www.instagram.com/halilproskin" },
      {
        type: "email",
        url: "https://mail.google.com/mail/?view=cm&fs=1&to=ismailhalil073@gmail.com",
      },
      { type: "whatsapp", url: "https://wa.me/905399879801" },
    ],
  },
  { 
    id: 2,
    GirlImg,
    title: "أروى",
    text: "تشرف على تنظيم المحتوى وتنسيقه داخل المنصة، وتعمل على ضمان سهولة وصول الطلاب للمعلومة بطريقة واضحة ومباشرة.",
    gender: "female",
    icons: [
      {
        type: "email",
        url: "https://mail.google.com/mail/?view=cm&fs=1&to=arwaar244@gmail.com",
      },
    ],
  },
  {
    id: 4,
    img,
    title: "سامي",
    text: "مهتم بتجربة المستخدم واختبار المميزات الجديدة قبل نشرها. يساهم في تحسين الأداء وتقديم اقتراحات تطويرية مستمرة.",
    gender: "male",
    icons: [
      {
        type: "email",
        url: "https://mail.google.com/mail/?view=cm&fs=1&to=simesimsami@gmail.com",
      },
      { type: "phone", url: "tel:+4915210379018" },
    ],
  },
  {
    id: 5,
    GirlImg,
    title: "لجين",
    text: "تعمل على تصميم العناصر البصرية للمنصّة وتطوير الهوية البصرية. تهتم بجعل الواجهات بسيطة وسهلة للمستخدم.",
    gender: "female",
    icons: [
      {
        type: "email",
        url: "https://mail.google.com/mail/?view=cm&fs=1&to=lujainmamoun47@gmail.com",
      },
    ],
  },
  {
    id: 6,
    GirlImg,
    title: "شيماء",
    text: "متخصّصة بكتابة المحتوى التعليمي ومراجعة الدروس والمقالات. تركّز على تقديم معلومات دقيقة ومناسبة لجميع المستويات.",
    gender: "female",
    icons: [
      { type: "instagram", url: "https://www.instagram.com/seymaelali06" },
      {
        type: "linkedin",
        url: "https://www.linkedin.com/in/seyma-elali-876ba6334",
      },
      { type: "whatsapp", url: "https://wa.me/905363368731" },
    ],
  },
  {
    id: 7,
    GirlImg,
    title: "مها",
    text: "تساهم في إدارة المشروعات والتأكد من سير العمل بشكل منظم. تعمل على متابعة المهام وتنسيق التواصل بين أعضاء الفريق.",
    gender: "female",
    icons: [
      {
        type: "email",
        url: "https://mail.google.com/mail/?view=cm&fs=1&to=mahaaburas65@gmail.com",
      },
    ],
  },
  {
    id: 8,
    img,
    title: "عبدالرحمن",
    text: "مسؤول عن تطوير الميزات الخلفية للمنصّة وتحسين قواعد البيانات. يهتم بالأمان والأداء ليضمن تجربة ثابتة وسريعة.",
    gender: "male",
    icons: [
      {
        type: "email",
        url: "https://mail.google.com/mail/?view=cm&fs=1&to=aboudsh267@gmail.com",
      },
    ],
  },
]


export const iconMap = {
  email: FaRegEnvelope,
  phone: FaMobileAlt,
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
  whatsapp: FaWhatsapp,
};
