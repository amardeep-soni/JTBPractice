function Card({element}) {
  return (
    <div className="product-card">
      <div className="image-box">
        <img
          src={element.img}
          alt="Smart Watch"
        />
      </div>
      <div className="product-info">
        <span className="category">{element.category}</span>
        <h3>{element.title}</h3>
        <div className="price">${element.price}</div>
        {element.inCart ? (<p>Already in cart</p>):(<button>Add to Cart</button>)}
      </div>
    </div>
  );
}
export default Card;