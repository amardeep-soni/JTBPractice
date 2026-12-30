import "./App.css";
import Footer from "./Footer";
import Header from "./Header";

function App(){
  
  let name = "Govind";
  let marks = 23;



  return(
    <>
      <Header compName={name} lastName="Soni" />  
        <div className="hero"></div>
        <img src="https://images.dog.ceo/breeds/borzoi/n02090622_7677.jpg" alt="" />
        <div className="asdf">{name}</div>
        <div className="asdf">{marks + 3}</div>
        <form action="">
          <label htmlFor="name">Name</label>
          <input type="text" id="name" />
        </form>
        <Footer madeBy={name} lasName="asdf" />

    </>
  )
}

export default App;