function Header({compName, lastName}){
    return (
      <div className="nav">
        <div className="logo">{compName} {lastName}</div>
        <div className="">
             <a href="">HOme</a>
          <a href="">About</a>
          <a href="">Contact</a>
          </div>    
        </div>  
    )
}

export default Header;