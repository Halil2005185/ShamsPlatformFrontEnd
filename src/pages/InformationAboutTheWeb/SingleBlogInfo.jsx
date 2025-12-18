import { Link, Navigate, useParams } from "react-router-dom";
import "./SingleBlogInfo.css";
import { CardPage } from "./Information";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaWhatsapp,
  FaCheck,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Planet from "../../../public/download.jpg";
import JoinUs from "../../components/JoinUs/JoinUs.jsx";

function SingleBlogInfo() {
  const { id } = useParams();
  
  // Find the specific card data
  const blogPost = CardPage.find(card => card.id == id);

  if (!blogPost) {
      return <div>Blog post not found</div>; // Or redirect
  }

  return (
    <>
      <div className="blog-wrapper">
        <div className="blog-container">
            
            {/* Article Section */}
            <article className="blog-article">
                <header className="article-header">
                    <h1 className="article-title">{blogPost.title}</h1>
                    <div className="article-meta">
                        {/* Add date or author here if available in the future */}
                    </div>
                </header>

                <div className="article-body">
                    <p className="article-intro">{blogPost.text}</p>
                    
                    <div className="article-image-container">
                        <img 
                            src={blogPost.img} 
                            alt={blogPost.title} 
                            className="article-main-image"
                        />
                    </div>

                    <div className="article-content">
                        <p>{blogPost.text2}</p>
                        <p>{blogPost.text3}</p>
                    </div>
                </div>

                {/* Features Section (Planet Image part) */}
                <div className="article-footer">
                     <p>
                        منصة شمس مصممة لتمنحك تجربة تعليمية مريحة وواضحة. نحرص على
                        تقديم أدوات، مقالات، ودروس تساعدك تتقدّم بثقة وتكتسب مهارات
                        حقيقية.
                     </p>
                     <div className="article-tags-share">
                        <div className="tags">
                            وسوم المقال : <span>مشروع</span>
                        </div>
                        <div className="share-links">
                            <span>مشاركة</span>
                            <div className="social-icons">
                                <a href="#"><FaFacebookF /></a>
                                <a href="#"><FaXTwitter /></a>
                                <a href="#"><FaLinkedinIn /></a>
                                <a href="#"><FaWhatsapp /></a>
                            </div>
                        </div>
                     </div>
                </div>
            </article>

            {/* Features Section (Planet Image part) - Floating Card 2 */}
            <section className="features-section">
                <div className="features-grid">
                    <div className="features-image">
                            <img src={Planet} alt="Features" />
                    </div>
                    <div className="features-list-container">
                        <h3>نوفّر لك أدوات تدعم تعلّمك وتطوّرك</h3>
                        <div className="features-list">
                            {[
                                "موارد تعليمية متنوعة",
                                "دعم لكل التخصصات",
                                "تنظيم سهل للمحتوى",
                                "خصوصية وأمان كامل",
                                "تفاعل فعلي مع المحتوى",
                                "راحة في التصفح والاستخدام"
                            ].map((feature, index) => (
                                <div key={index} className="feature-item">
                                    <FaCheck className="icon" />
                                    <span>{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Comment Section */}
            <section className="comment-section">
                <div className="comment-header">
                    <h3>اترك تعليقك</h3>
                    <p>بريدك الإلكتروني لن يتم نشره. الحقول المطلوبة مميزة بعلامة *</p>
                </div>

                <form className="comment-form">
                    <div className="form-group full-width">
                        <label htmlFor="comment">التعليق *</label>
                        <textarea id="comment" name="comment" rows="5"></textarea>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="name">الاسم *</label>
                            <input type="text" id="name" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">البريد الإلكتروني *</label>
                            <input type="email" id="email" />
                        </div>
                    </div>

                    <div className="form-group">
                         <label htmlFor="website">الموقع الإلكتروني</label>
                         <input type="url" id="website" />
                    </div>

                    <div className="checkbox-group">
                        <input type="checkbox" id="save-info" />
                        <label htmlFor="save-info">
                            احفظ اسمي وبريدي الإلكتروني وموقعي في هذا المتصفح لاستخدامهم عند التعليق مرة أخرى.
                        </label>
                    </div>

                    <button type="submit" className="btn-submit">انشر التعليق</button>
                </form>
            </section>

        </div>
      </div>
      <JoinUs />
    </>
  );
}

export default SingleBlogInfo;
