import "./App.css";
import Card from "./Card";

function App() {
  let products = [
    {
      id: 1,
      title: "iPhone 15 Pro",
      price: 129999,
      category: "Electronics",
      img: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500",
      inCart: false,
    },
    {
      id: 2,
      title: "Wireless Headphones",
      price: 4999,
      category: "Electronics",
      img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
      inCart: true,
    },
    {
      id: 3,
      title: "Premium Laptop Bag",
      price: 2499,
      category: "Accessories",
      img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
      inCart: false,
    },
    {
      id: 4,
      title: "Stainless Steel Water Bottle",
      price: 899,
      category: "Lifestyle",
      img: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500",
      inCart: true,
    },
    {
      id: 5,
      title: "USB-C Fast Charger",
      price: 1499,
      category: "Electronics",
      img: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500",
      inCart: false,
    },
    {
      id: 6,
      title: "Smart Watch",
      price: 5999,
      category: "Electronics",
      img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
      inCart: false,
    },
    {
      id: 7,
      title: "Running Sneakers",
      price: 3499,
      category: "Fashion",
      img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
      inCart: false,
    },
    {
      id: 8,
      title: "Classic Backpack",
      price: 1999,
      category: "Accessories",
      img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
      inCart: true,
    },
    {
      id: 9,
      title: "Mechanical Keyboard",
      price: 4299,
      category: "Electronics",
      img: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500",
      inCart: false,
    },
    {
      id: 10,
      title: "Modern Sunglasses",
      price: 1299,
      category: "Fashion",
      img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500",
      inCart: false,
    },
  ];

  return (
    <>
      <section className="products">
        <h1>Our Products</h1>
        <p className="subtitle">Discover our latest collection</p>

        <div className="product-container">
          {products.map((ele, index) => (
            <Card element={ele} key={index} />
          ))}

          {/* <Card  title="car"  price="34" />
          <Card title="watch" price="35" />
          <Card title="iphone" price="677" />
          <Card title="projector" price="456" /> */}
        </div>
      </section>
    </>
  );
}

export default App;
