import { useParams } from "react-router"
import { imagesdata } from "./Images"
import "./DynamicContent.css"
import { Link } from "react-router-dom";

const DynamicContent = () => {


    const { albin_id } = useParams()

    return (
        <div className="Container">
            <h2>Hello Guys, This is the Id: {albin_id}</h2>
            {imagesdata.map((item) => (
                <div key={item.id} style={{ margin: "20px", display: "inline-block", textAlign: "center" }}>
                    <img
                        src={item.download_url}
                        alt="Random"
                        height="250px"
                        width="300px"
                        className="gallery-img"
                        style={{ display: "block", marginBottom: "10px" }}
                    />
                    <Link to={`/dynamic/${item.id}`}>
                        <button style={{ padding: "8px 16px", borderRadius: "5px", backgroundColor: "#007bff", color: "white", border: "none", cursor: "pointer" }}>
                            View Image
                        </button>
                    </Link>
                    
                </div>
            ))}

        </div>
    )

}

export default DynamicContent








{/* <img
                src="https://picsum.photos/id/19/2500/1667"
                height="300px"
                width="300px"
            /> */}
{/* {
                imagesdata.map( Image => <Image  key ={id} image={imagesdata.download_url}/> )
            } */}