import "../page/Team/Team.css"
function GroupMembers({ img, text, title }) {

    return <div className="GroupMember">
        <img className="GroupMemberImg" src={img} alt={img} />
        <p className="text">{text}</p>
        <p className="title">{title}</p>
    </div>
}
export default GroupMembers