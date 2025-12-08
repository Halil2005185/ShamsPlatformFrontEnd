import "../dashbord/Dashbord.css";
import DashbordBox from "../DashbordBox";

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
          />
        ))}
      </div>
    </div>
  );
}

export default Dashbord;
