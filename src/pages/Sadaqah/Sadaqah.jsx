import "./Sadaqah.css";
import "../../styles/global.css";
import Card from "../../components/Card/card.jsx";
import { FaPhone, FaComments, FaEnvelope } from "react-icons/fa";


export default function Sadaqah() {
    return(
        <main className="SadaqahPage">
            {/*hero section */}
          <div className="sadaqah-hero-section">
             <h1>المساهمة في نشر العلم</h1>
            <p>ساهم في نشر العلم عبر شراء دورة وإهدائها لمن يحتاجها. تبرعك يمنح فرصة تعلّم جديدة لمن يستحق.
يمكنك اهداء الدورة لشخص تختاره، أو تركها لمنصتنا كي نوصلها إلى من يسعى للتعلّم ولا يملك القدرة عليه. مبادرة صغيرة منك قد تفتح بابًا كبيرًا في حياة أحدهم.             
              <strong> قال رسول الله ﷺ:
              «من سلك طريقًا يلتمس فيه علمًا، سهّل الله له به طريقًا إلى الجنة»</strong></p>
          </div>
          {/*cards */}
            <div className="cards">
      <Card
        imageSrc="/courses-image3.jpg"
        price="49.00"
        rating={4}
        title="Html"
        description="تعلم أساسيات بناء صفحات الويب باستخدام HTML من خلال خطوات عملية. تبدأ الدورة بشرح العناصر الدلالية وتنظيم هيكل الصفحة، ثم ستقوم ببناء صفحات كاملة مع النماذج والجداول والوسائط."
        link="/courses/html"
      />
      <Card
        imageSrc="/courses-image2.jpg"
        price="59.00"
        rating={4}
        title="CSS"
        description= "أضف الجمال والتنسيق إلى صفحاتك باستخدام CSS الحديثة بأسلوب عملي وممتع. تبدأ الدورة بأساسيات التنسيق والألوان، ثم تتقدم إلى تقنيات متقدمة مثل Flexbox وGrid وتصميم الصفحات المتجاوبة."
        link="/courses/css"
      />
      <Card
       imageSrc="/courses-image1.jpg"
        price="69.00"
        rating={4}
        title="javascript"
        description="حوّل صفحاتك من ساكنة إلى تفاعلية باستخدام JavaScript بطريقة عملية ومباشرة. تبدأ الدورة بالأساسيات مثل المتغيرات والدوال، ثم تتعلم التحكم في DOM والأحداث، والعمل مع البيانات عبر Fetch وPromises. ستطبق كل مفهوم في مشاريع صغيرة، لتتمكن بنهاية الدورة من بناء صفحات ديناميكية وتفاعلية بشكل كامل."
        link="/courses/javascript"
      />

      <Card
       imageSrc="/courses-image4.jpg"
        price="79.00"
        rating={4}
        title="csharp"
        description="تعلم لغة C# بطريقة واضحة تعتمد على التطبيق العملي منذ اليوم الأول. تبدأ الدورة بالأساسيات وتنتقل بك تدريجياً إلى مبادئ البرمجة الكائنية (OOP) وبناء مشاريع حقيقية. ستعمل على مهام متنوعة تشمل التعامل مع البيانات، التحكم في التدفق، واستخدام LINQ. بنهاية الدورة ستكون قادرًا على إنشاء برامج قوية وتنظيم كودك بشكل احترافي."
        link="/courses/csharp"
      />
      <Card
       imageSrc="/courses-image5.jpg"
        price="39.00"
        rating={4}
        title="physics"
        description="اكتشف عالم الفيزياء بطريقة سهلة ومنهجية تساعدك على فهم الحركة والقوى والطاقة. تعتمد الدورة على الشرح المبسط ثم التطبيق من خلال مسائل تدريبية ومشاريع قصيرة. نستخدم الرسوم البيانية والأمثلة الواقعية لتوضيح الأفكار المعقدة وتسهيل الاستيعاب. الهدف هو تحويل الفيزياء من مادة صعبة إلى علم ممتع وسهل الفهم."
        link="/courses/physics "
      />
      <Card
       imageSrc="/courses-image6.jpg"
        price="69.00"
        rating={4}
        title="figma"
        description="صمّم واجهات مستخدم احترافية خطوة بخطوة باستخدام Figma. نبدأ بتعلم الأدوات الأساسية ثم ننتقل إلى بناء مكونات وأطر عمل قابلة لإعادة الاستخدام. ستعمل على مشاريع تصميم حقيقية تشمل تطبيقات كاملة وصفحات متعددة. الدورة تركّز على التفكير التصميمي وتنظيم العمل وإنشاء نماذج تفاعلية عالية الجودة."
        link="/courses/figma"
      />
      </div>

          {/* قسم تواصل معنا */}
<div className="sadaqah-Contact-options">

  {/* النص العلوي */}
  <div className="sadaqah-Contact-text">
    <h2>تواصل معنا</h2>
    <p>لأي استفسار يتعلق بالمساهمة أو دعم التعليم، يسعدنا التواصل معكم.</p>
  </div>

  {/* كروت تواصل معنا */}
  <div className="sadaqah-Contact-cards">
    
    {/* كرت الاتصال */}
    <div className="sadaqah-contact-card">
      <div className="floating-icon">
        <FaPhone />
      </div>
      <h3>اتصل بنا</h3>
      <p>للاستفسارات المباشرة المتعلقة بالتبرع أو الدعم.</p>
      <span className="card-info">+90 000 000 0000</span>
    </div>

    {/* كرت المحادثة */}
    <div className="sadaqah-contact-card">
      <div className="floating-icon">
        <FaComments />
      </div>
      <h3>محادثة عبر الرسائل</h3>
      <p>تواصل معنا عبر الرسائل وسنقوم بالرد في أقرب وقت.</p>
      <span className="card-info">متاح من 9 ص حتى 6 م</span>
    </div>

    {/* كرت الإيميل */}
    <div className="sadaqah-contact-card">
      <div className="floating-icon">
        <FaEnvelope />
      </div>
      <h3>إرسال بريد إلكتروني</h3>
      <p>يمكنك إرسال استفسارك وسنجيب خلال 24 ساعة.</p>
      <span className="card-info">support@madesign.com</span>
    </div>

    </div>
   </div>
      </main>
    );
}

