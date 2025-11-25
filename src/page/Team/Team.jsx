import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import img from "../../img/handsome-guy.jpg"
import GroupMembers from "../GroupMembers"
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import "./Team.css"
import PersonRate from "../PersonRate";
import { Autoplay } from "swiper/modules";
function Team() {

    const GroubMb = [
        { id: 1, img: img, title: "Halil", text: "software Eng" },
        { id: 2, img: img, title: "Arwa", text: "software Eng" },
        { id: 2, img: img, title: "Sami", text: "software Eng" },
        { id: 2, img: img, title: "Lujain", text: "software Eng" },
        { id: 2, img: img, title: "sheyma", text: "software Eng" },
        { id: 2, img: img, title: "maha", text: "software Eng" },
    ]

    const [Project, setProject] = useState(0);
    const [YearExperience, setYearExperience] = useState(0);
    const [Money, setMoney] = useState(0);
    const [ExpertTeam, setExpertTeam] = useState(0);
    const [CreativePractice, setCreativePractice] = useState(0);
    useEffect(() => {
        let prj = 128;
        let starttiming = setTimeout(() => {
            setProject(prev => {
                if (prev >= prj) {
                    return prev;
                }
                return prev + 1;
            });
        }, 100);
        return () => clearTimeout(starttiming)
    })
    useEffect(() => {
        let year = 38;
        let startingTime = setTimeout(() => {
            setYearExperience(prev => {
                if (prev >= year) {
                    return prev;
                }

                return prev + 1;
            });
        }, 100);

        return () => clearTimeout(startingTime);
    }, [YearExperience]);
    useEffect(() => {
        let mny = 100;
        let startingTime1 = setTimeout(() => {
            setMoney((prev) => {
                if (prev >= mny) {
                    return prev
                }
                return prev + 1;
            })
            return () => clearTimeout(startingTime1)
        }, 50);
    }, [Money])
    useEffect(() => {

        let Ext = 63;
        let startingTime2 = setTimeout(() => {
            setExpertTeam((prev) => {
                if (prev >= Ext) {
                    return prev
                }
                return prev + 1
            })
            return () => clearTimeout(startingTime2)
        }, 35);
    }, [ExpertTeam])
    useEffect(() => {


        let Creative = 270;
        let startingTime3 = setTimeout(() => {
            setCreativePractice((prev) => {
                if (prev >= Creative) {
                    return prev
                }
                return prev + 1
            })
        }, 100);
        return () => clearTimeout(startingTime3)

    }, [CreativePractice])
    return <div className="cnt1">

        <div className="All-p">
            <p className="our-team-p">فريقنا</p>
            <div className="div-p">
                <p className="our-team-p1">التقِ مع فريق الخبراء أعضاء مشروعنا</p>
            </div>
        </div>
        <div className="Members">
            {GroubMb.map((person) =>
                <GroupMembers img={person.img} text={person.text} title={person.title} />
            )}
        </div>
        <div className="Statistics">
            <div className="statis">
                <div className="numbers">
                    <span className="operation">k</span>
                    <span className="nmb">{Project}</span>
                </div>
                <p className="sta-p">Project Completed</p>
            </div >
            <div className="statis">
                <div className="numbers">
                    <span className="operation">+</span>
                    <span className="nmb">{YearExperience}</span>
                </div>
                <p className="sta-p">Years Experience</p>
            </div>
            <div className="statis">
                <div className="numbers">
                    <span className="operation">%</span>
                    <span className="nmb">{Money}</span>
                </div >
                <p className="sta-p">Money Back</p>
            </div>
            <div className="statis">
                <div className="numbers">
                    <span className="operation">+</span>
                    <span className="nmb">{ExpertTeam}</span>
                </div>
                <p className="sta-p">Expert Team</p>
            </div>
            <div className="statis">
                <div className="numbers">
                    <span className="operation">k</span>
                    <span className="nmb">{CreativePractice}</span>
                </div>
                <p className="sta-p">Creative Practice</p>
            </div>
        </div>
        <div className="Testimonial">
            <div className="Testimonial-left">
                <p className="Testimonial-p1">شهادة العملاء</p>
                <p className="Testimonial-p2">رأي عملائنا</p>
                <p className="Testimonial-p3">
                    خدمة مميزة وجودة عالية جعلت تجربتنا أفضل مما توقّعنا.
                </p>
                <Link className="ReadMore" to={"/"}>اقرأ المزيد</Link>

            </div>

            <div className="Testimonial-right">

                <Swiper
                    style={{ width: "50vw", overflow: "hidden" }}
                    slidesPerView="auto"
                    spaceBetween={0}
                    loop={true}
                >
                    <SwiperSlide><PersonRate /></SwiperSlide>
                    <SwiperSlide><PersonRate /></SwiperSlide>
                    <SwiperSlide><PersonRate /></SwiperSlide>
                    <SwiperSlide><PersonRate /></SwiperSlide>
                    <SwiperSlide><PersonRate /></SwiperSlide>
                    <SwiperSlide><PersonRate /></SwiperSlide>
                </Swiper>



            </div>
        </div>
    </div>
}
export default Team