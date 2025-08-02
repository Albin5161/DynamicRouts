import { useParams } from "react-router-dom";
import { imagesdata } from "./Images";

const ImageDetails = () => {
  const { albin_id } = useParams();

  const image = imagesdata.find((img) => img.id === albin_id);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Image Details</h2>
      <img
        src={image.download_url}
        alt="Selected"
        width="500px"
        height="auto"
        style={{ borderRadius: "10px" }}
      />
      <h3>Author: {image.author}</h3>
      <p>Size: {image.width} x {image.height}</p>
    </div>
  );
};

export default ImageDetails;