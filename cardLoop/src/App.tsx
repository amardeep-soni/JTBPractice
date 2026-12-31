import "./App.css";
import Card from "./Card";

function App() {
  let products = [
    {
      title: "iphone 12",
      price: 3444,
      category: "Electronics",
      img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    },
    {
      title: "Projector",
      price: 3456,
      category: "Electronics",
      img: "https://cdn.prod.website-files.com/5ee0a01b09389eebf4c09b45/667c516ff83a3c815973676e_1-Before-Mobile.webp",
    },
    {
      title: "Laptop Bag",
      price: 44,
      category: "Accessorices",
      img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    },
    {
      title: "Water Bootle",
      price: 34,
      category: "None",
      img: "https://cdn.prod.website-files.com/5ee0a01b09389eebf4c09b45/667c516ff83a3c815973676e_1-Before-Mobile.webp",
    },
    {
      title: "usb connector",
      price: 124,
      category: "Electronics",
      img: "https://cdn.prod.website-files.com/5ee0a01b09389eebf4c09b45/667c516ff83a3c815973676e_1-Before-Mobile.webp",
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
