import "./App.css"
import Footer from "./footer";
import Header from "./Header";


function App (){
  const name = "Amar";
  const age  = 22;
  const isVisible = false;

  return (
    <>
      <Header />
      <div className="hero">
        <h1>Welcome {name} !</h1>
        <h2>my age is {age+4 }</h2>
        {isVisible ? "hello" : "asdf"}
      </div>
      <Footer />
    </>
  );
}

export default App;