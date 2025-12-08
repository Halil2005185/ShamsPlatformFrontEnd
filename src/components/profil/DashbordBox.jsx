function DashbordBox({ iconkreis, number, name }) {
  return (
    <div className="D-box">
      <div className="iconkreis">{iconkreis}</div>
      <div className="courses-number">{number}</div>
      <div className="courses-name">{name}</div>
    </div>
  );
}
export default DashbordBox;
