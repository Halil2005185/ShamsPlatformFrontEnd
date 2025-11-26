import { useParams } from "react-router-dom"

useParams
function InformationAboutTheWeb() {
    const { id } = useParams();
    const PageId = Number(id);
    return <div>
        {PageId}
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Amet praesentium ratione sunt debitis at sit sequi perspiciatis libero ducimus magni vero labore reiciendis, eos laboriosam aperiam numquam quidem omnis repellat.
    </div>
}
export default InformationAboutTheWeb