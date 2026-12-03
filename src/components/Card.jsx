

const Card = ({image, imagesrc, title}) => {
  return (
    <div className="card" style={{ width: "18rem" }}>
  <div className="card-body">
   {image? <img src={imagesrc}className="card-img" alt="..."/>:null}
    <h5 className="mt-2 mb-0">{title}</h5>
    <p className="card-text fg-2">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <small className="fg-3">Last updated 3 mins ago</small>
  </div>
</div>
  );
};

export default Card;
