import "../dashbord/Dashbord.css";
import DashbordBox from "../dashbordbox/DashbordBox";

function Dashbord({ dashbordData }) {
  return (
    <div className="dashobrd-contaniner">
      <div className="dashbord-header">
        <h4>مركز التحكم</h4>
      </div>
      <div className="dashbord-boxs">
        {dashbordData.map((item, index) => (
          <DashbordBox
            key={index}
            iconkreis={item.iconkreis}
            number={item.number}
            name={item.name}
            color={item.color}
          />
        ))}
      </div>
    </div>
  );
}

export default Dashbord;
