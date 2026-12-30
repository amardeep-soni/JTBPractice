import "./App.css";
import Footer from "./Footer";
import Header from "./Header";

function App(){
  return(
    <>
      <Header />  
        <div className="hero"></div>
        <img src="https://images.dog.ceo/breeds/borzoi/n02090622_7677.jpg" alt="" />
        <Footer />
        <div className="asdf"></div>
        <form action="">
          <label htmlFor="name">Name</label>
          <input type="text" id="name" />
        </form>

    </>
  )
}

export default App;