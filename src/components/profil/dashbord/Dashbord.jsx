import "../dashbord/Dashbord.css";
import DashbordBox from "../dashbordbox/DashbordBox";
import Enrolled_Courses from "../Enrolled_Courses/Enrolled_Courses";

function Dashbord({ dashbordDat }) {
  return (
    <div className="dashobrd-contaniner">
      <div className="dashbord-header">
        <h4>لوحه التحكم</h4>
      </div>
      {/* <div className="dashbord-boxs">
        {dashbordData.map((item, index) => (
          <DashbordBox
            key={index}
            iconkreis={item.iconkreis}
            number={item.number}
            name={item.name}
            color={item.color}
          />
        ))}
      </div> */}
      <div className="Enrolled_Courses">
        <Enrolled_Courses id="1" />
      </div>
    </div>
  );
}

export default Dashbord;
