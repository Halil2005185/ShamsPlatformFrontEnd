import courseImg from "../../../public/10946063-removebg-preview.png"

export default function courseDetails(){
    return(
        <>
        <div className="courseDetails">
            <div className="courseInfos">
                <div className="courseDescription">
                    <h1 className="courseName">HTML Course</h1>
                    <p className="teacherName">Ali Hasani</p>
                </div>
                <div className="courseImg">
                    <img src={courseImg} alt="Course Img" />
                </div>
            </div>
        </div>
        </>
    );
}