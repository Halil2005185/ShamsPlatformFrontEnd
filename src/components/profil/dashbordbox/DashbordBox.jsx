import "./dashbordbox.css";

function DashbordBox({ iconkreis, number, name, color }) {
  return (
    <div className="D-box" style={{ "--main-color": color }}>
      <div className="iconkreis">{iconkreis}</div>
      <div className="courses-number">{number}</div>
      <div className="courses-name">{name}</div>
    </div>
  );
}

export default DashbordBox;
