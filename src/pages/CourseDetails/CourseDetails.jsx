import "./CourseDetails.css";
import { useParams } from "react-router-dom"

import courseImg from "../../../public/courseImg.png"

export default function CourseDetails() {
  let {id} = useParams();

let courses ={
 html:{
  id: "html",
  title: "دورة HTML",
  description: "تعلم أساسيات بناء صفحات الويب باستخدام HTML.",
  image: courseImg,
  price: "$49",
  paymentType: "One Time Payment",
  whatYouWillGet: [
    "إتقان العناصر الدلالية وتنظيم هيكل الصفحة.",
    "التعامل مع النماذج وإضافة حقول الإدخال والتحقق الأساسي.",
    "إدراج الصور والفيديو والصوت بشكل متجاوب.",
    "أفضل الممارسات لكتابة كود نظيف ومتوافق مع محركات البحث."
  ],
  overview: {
    whatYouWillLearn: [
      "كيفية بناء صفحات ويب باستخدام عناصر HTML بشكل صحيح.",
      "تنظيم المحتوى وإضافة الروابط والجداول والنماذج.",
      "إدراج الوسائط المتعددة مثل الصور والفيديو والصوت.",
      "كتابة كود نظيف وقابل للتوسع ومتوافق مع محركات البحث."
    ],
    whoIsThisFor: [
      "المبتدئون الذين يرغبون في دخول عالم تطوير الويب.",
      "الطلاب الذين يحتاجون إلى أساس قوي قبل تعلم CSS وJavaScript.",
      "المصممون الذين يريدون فهم البنية الأساسية للصفحات.",
      "أي شخص يسعى لتأسيس قاعدة متينة في تطوير الويب."
    ]
 }
  },
  css:{
  id: "css",
  title: "دورة CSS",
  description: "أضف الجمال والتنسيق إلى صفحاتك باستخدام CSS الحديثة.",
  image: courseImg,
  price: "$59",
  paymentType: "One Time Payment",
  whatYouWillGet: [
    "تعلم أنظمة التخطيط الحديثة (Flexbox وGrid).",
    "إنشاء تصميمات متجاوبة تناسب جميع الأجهزة.",
    "تحسين النصوص والألوان والتأثيرات البصرية.",
    "ملفات موارد وقوالب جاهزة للاستخدام."
  ],
  overview: {
    whatYouWillLearn: [
      "كيفية استخدام CSS لتنسيق النصوص والألوان والمسافات.",
      "بناء تخطيطات متقدمة باستخدام Flexbox وGrid.",
      "تصميم صفحات متجاوبة تعمل على مختلف الأجهزة.",
      "إنشاء أنماط قابلة لإعادة الاستخدام وتحسين الأداء."
    ],
    whoIsThisFor: [
      "المبتدئون الذين أنهوا دورة HTML ويريدون تعلم التصميم.",
      "الطلاب الذين يسعون لبناء واجهات ويب جذابة.",
      "المصممون الذين يريدون تحسين مهاراتهم في CSS.",
      "أي شخص يرغب في تطوير صفحات ويب احترافية."
    ]
  }
},
javascript: {
  id: "javascript",
  title: "دورة JavaScript",
  description: "حوّل صفحاتك من ساكنة إلى تفاعلية باستخدام JavaScript.",
  image: courseImg,
  price: "$69",
  paymentType: "One Time Payment",
  whatYouWillGet: [
    "إتقان أساسيات اللغة مثل المتغيرات والدوال.",
    "التحكم في واجهة المستخدم عبر DOM والأحداث.",
    "التعامل مع البيانات باستخدام Fetch وPromises.",
    "مشاريع عملية صغيرة لتطبيق المفاهيم."
  ],
  overview: {
    whatYouWillLearn: [
      "أساسيات اللغة: المتغيرات، الدوال، الكائنات والمصفوفات.",
      "كيفية التحكم في عناصر الصفحة عبر DOM.",
      "التعامل مع الأحداث وإضافة وظائف تفاعلية.",
      "استخدام APIs لجلب البيانات من مصادر خارجية."
    ],
    whoIsThisFor: [
      "المبتدئون الذين أنهوا HTML وCSS.",
      "الطلاب الذين يريدون إضافة التفاعل لمواقعهم.",
      "المطورون الذين يسعون لفهم أساسيات JavaScript.",
      "أي شخص يرغب في بناء تطبيقات ويب ديناميكية."
    ]
  }
},
csharp: {
  id: "csharp",
  title: "دورة C#",
  description: "تعلم لغة C# لبناء تطبيقات قوية ومتعددة الاستخدامات.",
  image: courseImg,
  price: "$79",
  paymentType: "One Time Payment",
  whatYouWillGet: [
    "فهم البنية الأساسية للغة C#.",
    "إتقان مفاهيم البرمجة الكائنية (OOP).",
    "التعامل مع البيانات باستخدام LINQ.",
    "مشاريع عملية مثل أدوات Console وتطبيقات سطح المكتب."
  ],
  overview: {
    whatYouWillLearn: [
      "أساسيات اللغة: الأنواع، التحكم في التدفق، الدوال.",
      "مفاهيم البرمجة الكائنية مثل الوراثة والتعددية.",
      "التعامل مع المجموعات والاستعلامات باستخدام LINQ.",
      "إدارة الأخطاء وكتابة كود منظم وقابل للتوسع."
    ],
    whoIsThisFor: [
      "الطلاب الذين يرغبون في دخول عالم البرمجة.",
      "المطورون المبتدئون الذين يريدون تعلم لغة قوية.",
      "المهتمون بتطوير تطبيقات سطح المكتب أو الويب.",
      "أي شخص يسعى لتعلم لغة مستخدمة في بيئة مايكروسوفت."
    ]
  }
},
physics:{
  id: "physics",
  title: "دورة الفيزياء",
  description: "اكتشف القوانين التي تحكم الحركة والطاقة والقوى.",
  image: courseImg,
  price: "$39",
  paymentType: "One Time Payment",
  whatYouWillGet: [
    "وصول كامل إلى جميع المحاضرات.",
    "واجبات ومسائل تدريبية مع حلول.",
    "مشاريع جماعية لتطبيق المفاهيم.",
    "ملخصات وقوائم معادلات للمراجعة."
  ],
  overview: {
    whatYouWillLearn: [
      "أساسيات الحركة والقوانين الفيزيائية.",
      "طرق حل المسائل خطوة بخطوة.",
      "استخدام الرسوم البيانية والمتجهات لتوضيح المفاهيم.",
      "أمثلة تطبيقية من الحياة اليومية والهندسة."
    ],
    whoIsThisFor: [
      "طلاب المدارس الذين يحتاجون إلى أساس قوي في الفيزياء.",
      "طلاب الجامعات في التخصصات العلمية والهندسية.",
      "الأشخاص المهتمون بفهم الظواهر الطبيعية.",
      "أي شخص يريد تحسين مهاراته في حل المسائل الفيزيائية."
    ]
  }
},
mechanics: {
  id: "mechanics",
  title: "دورة الميكانيك",
  description: "افهم كيف تتحرك الأجسام وتتوازن القوى عبر الميكانيك الكلاسيكي.",
  image: courseImg,
  price: "$59",
  paymentType: "One Time Payment",
  whatYouWillGet: [
    "واجبات عملية على مسائل السكونيات والديناميكيات.",
    "مشاريع جماعية لحل مشاكل هندسية.",
    "ملفات مرجعية ودراسات حالة.",
    "وصول مدى الحياة إلى محتوى الدورة."
  ],
  overview: {
    whatYouWillLearn: [
      "أساسيات السكونيات: المخططات والتوازن.",
      "الديناميكيات: قوانين الحركة والدوران.",
      "أساسيات المواد والإجهاد والانفعال.",
      "تطبيقات عملية تربط النظرية بالهندسة."
    ],
    whoIsThisFor: [
      "طلاب الهندسة الميكانيكية والمدنية.",
      "الطلاب الذين يدرسون العلوم التطبيقية.",
      "المهندسون المبتدئون الذين يحتاجون إلى أساس قوي.",
      "أي شخص مهتم بفهم الميكانيك بشكل عملي."
    ]
  },
  figma: {
  id: "figma",
  title: "دورة Figma",
  description: "صمم واجهات مستخدم احترافية من الفكرة إلى النموذج التفاعلي.",
  image: courseImg,
  price: "$69",
  paymentType: "One Time Payment",
  whatYouWillGet: [
    "واجبات عملية على تصميم واجهات.",
    "مشاريع جماعية لتصميم تطبيقات كاملة.",
    "مكتبة موارد وقوالب جاهزة.",
    "وصول دائم إلى جميع الدروس."
  ],
  overview: {
    whatYouWillLearn: [
      "أساسيات تصميم واجهات المستخدم مثل الشبكات والألوان.",
      "إنشاء مكونات قابلة لإعادة الاستخدام.",
      "بناء أنظمة تصميم منظمة وقابلة للتوسع.",
      "إضافة التفاعلات والحركات للنماذج الأولية."
    ],
    whoIsThisFor: [
      "المصممون المبتدئون الذين يريدون تعلم أدوات حديثة.",
      "المطورون الذين يرغبون في فهم تصميم الواجهات.",
      "الطلاب المهتمون بتجربة تصميم التطبيقات.",
      "أي شخص يسعى لتطوير مهاراته في تصميم واجهات المستخدم."
    ]
  }
}}
};


// css:{
//     title: "دورة CSS",
//     description: "تعلم تنسيق صفحات الويب باستخدام CSS.",
//     image: courseImg,
//     price: "$49",
//     paymentTimes: "One Time Payment",
//     whatYouWillGet :{
//       "تعلم أنظمة التخطيط الحديثة (Flexbox وGrid).",
//       "إنشاء تصميمات متجاوبة تناسب جميع الأجهزة.",
//       "تحسين النصوص والألوان والمسافات والتأثيرات البصرية.",
//       "أنماط جاهزة لعناصر شائعة مثل القوائم والبطاقات والنوافذ المنبثقة.",
//       "نصائح لتحسين الأداء وسهولة الصيانة."
//     },
//     overView : "إذا كان HTML هو الهيكل، فإن CSS هو الألوان والحياة. في هذه الدورة ستتعلم كيف تجعل صفحاتك أكثر جاذبية باستخدام أنماط التصميم الحديثة. سنغطي أساسيات التنسيق، أنظمة التخطيط مثل Flexbox وGrid، تصميم متجاوب يعمل على مختلف الأجهزة، بالإضافة إلى تحسين النصوص والألوان والتأثيرات البصرية. ستتعلم أيضًا كيفية بناء أنظمة تصميم متكاملة وقابلة لإعادة الاستخدام، مما يمنحك القدرة على إنشاء واجهات احترافية بسرعة وكفاءة."
// },
// js:{
//     title: "دورة JavaScript",
//     description: "تعلم برمجة صفحات الويب باستخدام JavaScript.",
//     image: courseImg,
//     price: "$49",
//     paymentTimes: "One Time Payment",
//     whatYouWillGet :{
//       "أساسيات اللغة: المتغيرات، الدوال، الكائنات والمصفوفات.",
//       "التحكم في واجهة المستخدم عبر DOM والأحداث.",
//       "التعامل مع البيانات باستخدام Fetch وPromises.",
//       "كتابة كود منظم وقابل لإعادة الاستخدام.",
//       "مشاريع صغيرة عملية لتطبيق المفاهيم."
//     },
//     overView: "JavaScript هي لغة التفاعل في الويب، ومن دونها تبقى الصفحات ساكنة. في هذه الدورة ستتعلم كيف تضيف الحيوية لمواقعك عبر التحكم في عناصر الصفحة، التعامل مع الأحداث، وإضافة وظائف ديناميكية. سنغطي أساسيات اللغة، البرمجة غير المتزامنة (Async)، التعامل مع واجهات برمجية (APIs)، وبناء تطبيقات صغيرة عملية. ستكتسب القدرة على تحويل الأفكار إلى وظائف حقيقية، مما يجعلك قادرًا على تطوير مواقع وتطبيقات ويب متكاملة."
// },
// cSharp:{
//     title: "دورة c#",
//     description: "تعلم برمجة صفحات الويب باستخدام c#.",
//     image: courseImg,
//     price: "$49",
//     paymentTimes: "One Time Payment",
//     whatYouWillGet :{
//         "فهم البنية الأساسية للغة C#.",
//         "إتقان مفاهيم البرمجة الكائنية (Classes, Interfaces, Inheritance).",
//         "التعامل مع المجموعات وLINQ للاستعلام عن البيانات.",
//         "إدارة الأخطاء وكتابة كود آمن.",
//         "مشاريع عملية مثل أدوات Console أو تطبيقات سطح المكتب."
//     },
//     overView : "C# هي لغة قوية ومتعددة الاستخدامات، تُستخدم في تطوير تطبيقات سطح المكتب، الويب، وحتى الألعاب عبر Unity. في هذه الدورة ستتعلم أساسيات اللغة، البرمجة الكائنية (OOP)، التعامل مع البيانات باستخدام LINQ، وإدارة الأخطاء. سنركز على كيفية كتابة كود منظم وقابل للتوسع، مع تطبيقات عملية مثل أدوات Console وتطبيقات سطح المكتب. هذه الدورة تمثل مدخلًا مثاليًا لعالم البرمجة الاحترافية باستخدام تقنيات مايكروسوفت."
// },
// js:{
//     title: "دورة الميكانيك",
//     description: "تعلم برمجة صفحات الويب باستخدام mechanic.",
//     image: courseImg,
//     price: "$49",
//     paymentTimes: "One Time Payment",
//     whatYouWillGet :{

//     }
// },
// js:{
//     title: "دورة c++",
//     description: "تعلم برمجة صفحات الويب باستخدام ++c.",
//     image: "/courses-image1.jpg",
//     price: "$49",
//     paymentTimes: "One Time Payment",
//     whatYouWillGet :{

//     }
// },
// };

let course = courses[id]
  if (!course){
    return <p></p>
}

return(
    <div className="course-details container flex">
      

      <div className="right-col">
        <div className="course-img">
          <img src={courseImg} alt="course img" />
        </div>

        <div className="get-course">
          <div className="price">
            <p>{course.price}</p>
          </div>
          <div className="course-details-buttons">
            <div className="add-to-cart">
              <button>Add To Cart</button>
            </div>
            <div className="enroll-now">
              <button>Enroll Now</button>
            </div>
          </div>

          <div className="what-you-get">
            <h3>What Youl'll Get</h3>
            <div className="listItems">
              {course.whatYouWillGet.map((item, index) =>(
                <p key={index}>{item} </p>
              ))}
            </div>
          </div>

          <div className="use-coupon">
              <button>Redeem</button>

              <input type="text" className="write-coupon"/>
          </div>
        </div>
      </div>
      <div className="left-col">
       <div className="left-side-header">
         <h1>{course.title}</h1>
        <span className="course-description">{course.description}</span>
        
       </div>
       <div className="left-side-overview">
        <h2>Course Overview</h2>
        <div className="overview-container">
          <div className="what-you-learn">
            <h3>What you'll Learn</h3>
            <div className="listItems">
              {course.overview.whatYouWillLearn.map((item, index) => (
                <p key={index}>{item}</p>
              ))}
            </div>
          </div>
          <div className="who-this-course-for">
            <h3>Who This Course is For</h3>
            <div className="listItems">
              {course.overview.whoIsThisFor.map((item, index) => (
                <p key={index}>{item}</p>
              ))}
            </div>
          </div>
        </div>
       </div>
      </div>
    </div>
  );
}
