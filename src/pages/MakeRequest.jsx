import axios from 'axios';
import React, { useEffect, useState } from 'react'

const MakeRequest = () => {
  const [products, setproducts] = useState([]);
  const [loading, setloading] = useState(true)
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('https://dummyjson.com/products');
      console.log(response);
        console.log(response.data.products);
        setproducts(response.data.products);
        setloading(false);
      } catch (error) {
       console.log(error);
       setloading(false);
      }
    };

    fetchProducts();

  },[] );
  return (
    <>
   <div>
    {loading ? (
      <div className="spinner-border" role="status">
  <span className="visually-hidden">Loading…</span>
</div>
    ) : ( <div className='d-flex flex-wrap gap-3 justify-content-center'>
      {products.map((prod , index) => (
      <section className="card" style={{width: "18rem"}} key={index}>
  <img src={prod.images[0]}className="card-img-top" alt="..."/>
  <div className="card-body">
    <h4 className="card-title">{prod.title}</h4>
    <h2>${prod.price}</h2>
    <p className="card-text">{prod.description}</p>
    <p className="card-text">{prod.category}</p>
    <h5>{prod.discountPercentage}% off</h5>
   <div className='d-flex gap-2'>
     <button className="btn btn-primary">Add to Cart</button>
     <button className="btn btn-secondary">Buy Now</button>
   </div>
  </div>
</section>))}
    </div>)}
   </div>
    </>
  )
}

export default MakeRequest