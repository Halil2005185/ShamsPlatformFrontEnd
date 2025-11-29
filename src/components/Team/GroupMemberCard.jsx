import "../../pages/Team/Team.css"
function GroupMemberCard({ img, text, title }) {

    return <div className="GroupMember1">
        <img className="GroupMemberImg" src={img} alt={img} />
        <p className="text">{text}</p>
        <p className="title1">{title}</p>
    </div>
}
export default GroupMemberCard