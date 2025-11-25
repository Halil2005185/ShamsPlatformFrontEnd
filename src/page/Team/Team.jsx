import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import img from "../../img/handsome-guy.jpg"
import GroupMembers from "../GroupMembers"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "./Team.css"
import PersonRate from "../PersonRate"

function Team() {
    const GroubMb = [
        { id: 1, img, title: "Halil", text: "software Eng" },
        { id: 2, img, title: "Arwa", text: "software Eng" },
        { id: 4, img, title: "Sami", text: "software Eng" },
        { id: 5, img, title: "Lujain", text: "software Eng" },
        { id: 6, img, title: "sheyma", text: "software Eng" },
        { id: 7, img, title: "maha", text: "software Eng" },
    ]

    const TotalPersonRate = [
        { id: 1, img, title: "Client", name: "Halil", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor inci dunt ut labore et dolore magna eiusmod." },
        { id: 2, img, title: "Client", name: "Arwa", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor inci dunt ut labore et dolore magna eiusmod." },
        { id: 3, img, title: "Client", name: "Sami", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor inci dunt ut labore et dolore magna eiusmod." },
        { id: 4, img, title: "Client", name: "Lujain", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor inci dunt ut labore et dolore magna eiusmod." },
        { id: 5, img, title: "Client", name: "sheyma", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor inci dunt ut labore et dolore magna eiusmod." },
        { id: 6, img, title: "Client", name: "maha", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor inci dunt ut labore et dolore magna eiusmod." },
    ]

    const [Project, setProject] = useState(0)
    const [YearExperience, SetYearExperience] = useState(0)
    const [Money, SetMoney] = useState(0)
    const [ExpertTeam, SetExpertTeam] = useState(0)
    const [CreativePractice, SetCreativePractice] = useState(0)

    // Project
    useEffect(() => {
        const target = 128
        if (Project >= target) return

        const timer = setTimeout(() => {
            setProject(prev => prev + 1)
        }, 20)

        return () => clearTimeout(timer)
    }, [Project])


    // Years
    // useEffect(() => {
    //     const target = 38
    //     if (YearExperience >= target) return

    //     const timer = setTimeout(() => {
    //         setYearExperience(prev => prev + 1)
    //     }, 100)

    //     return () => clearTimeout(timer)
    // }, [YearExperience])

    // // Money
    // useEffect(() => {
    //     const target = 100
    //     if (Money >= target) return

    //     const timer = setTimeout(() => {
    //         setMoney(prev => prev + 1)
    //     }, 50)

    //     return () => clearTimeout(timer)
    // }, [Money])

    // // ExpertTeam
    // useEffect(() => {
    //     const target = 63
    //     if (ExpertTeam >= target) return

    //     const timer = setTimeout(() => {
    //         setExpertTeam(prev => prev + 1)
    //     }, 35)

    //     return () => clearTimeout(timer)
    // }, [ExpertTeam])

    // // CreativePractice
    // useEffect(() => {
    //     const target = 270
    //     if (CreativePractice >= target) return

    //     const timer = setTimeout(() => {
    //         setCreativePractice(prev => prev + 1)
    //     }, 100)

    //     return () => clearTimeout(timer)
    // }, [CreativePractice])
    console.log(TotalPersonRate);

    return <div className="cnt1">

        <div className="All-p">
            <p className="our-team-p">فريقنا</p>
            <div className="div-p">
                <p className="our-team-p1">التقِ مع فريق الخبراء أعضاء مشروعنا</p>
            </div>
        </div>
        <div className="Members">
            {GroubMb.map((person) =>
                <GroupMembers key={person.id} img={person.img} text={person.text} title={person.title} />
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
                    className="my-swiper"
                    slidesPerView="auto"
                    spaceBetween={25}
                    loop={true}
                    freeMode={true}
                >
                    {TotalPersonRate.map(person => (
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
    </div>
}
export default Team