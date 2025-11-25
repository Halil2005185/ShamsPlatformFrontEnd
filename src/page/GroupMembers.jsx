import "../page/Team/Team.css"
function GroupMembers({ img, text, title }) {

    return <div className="GroupMember">
        <img src={img} alt={img} style={{ width: "250px", borderRadius: "10px" }} />
        <p className="text">{text}</p>
        <p className="title">{title}</p>
    </div>
}
export default GroupMembers