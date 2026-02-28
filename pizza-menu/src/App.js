
import './App.css';

 const pizzaData=[{
   name: "Focaccia",
   ingredients: "Bread with italian olive oil and rosemary",
     price: 6,
     photoName: "pizzas/focaccia.jpg",
     soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
     soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
     name: "Pizza Prosciutto",
     ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
     price: 18,
    photoName: "pizzas/prosciutto.jpg",
      soldOut: false,
}
 ]
function App() {
  console.log("console")
  return (
    <div className='container'>
      <Header/>
    <Menu/>
    <Footer/>
    </div>
  );
}
function Header()
{
  return(
    <header className='header'>
      <h1>FAST REACT PIZZA CO.</h1>
    </header>
  );
}
function Footer()
{
  let time= new Date().getHours()
  console.log(time);
  let openHour= 12;
  let closeHour=20;
  let isOpen = time>openHour && time< closeHour;
  // return(
  //   isOpen && (
  //   <footer className='footer'>
  //     <p>We are open now!!</p>
  //     <div className='order'>
  //       <button className='btn'>Order Now</button>
  //     </div>
  //   </footer>
  //   )
  // );
  

  // above method is only usable jab sirf true hone par kuch dikhana ho. in our case else condition b krni h

  return(
    <footer className='footer'>
      {isOpen ? ( 
      <div className='order'>
        <p>We are open now!!</p>
        <button className='btn'>Order Now</button>
      </div>) : (<p>We are happy to serve you between {openHour}:00 and {closeHour}:00</p>)}
    </footer>
  )
}

function Pizza({pizza})
{
  //if(pizza.soldOut) return null; // called as immediate return. based on condition. 3rd way of conditional rendering
  return(
    <li className={`pizza ${pizza.soldOut ? "sold-out" : " "}`}>
      <img src={pizza.photoName} alt='text'></img>
      <div>
      <h3>{pizza.name}</h3>
      <p>{pizza.ingredients}</p>
      <span>{pizza.price}</span>
      </div>
    </li>
  );
}
function Menu()
{
  let menuLength= pizzaData.length
  console.log(menuLength)
  return menuLength>0?(
 <main className='menu'>
  <h2>OUR MENU</h2>
  <p>Authentic Italian cuisine, 6 creative dishes to choose form. All from our stone oven, all organic, all delicious</p>
  
  <div className='pizzas'>
    {pizzaData.map((elem)=>{
      return(<Pizza  key={elem.name} pizza={elem}/>)
    })}
  </div>
    
 </main>
 ) : (<h2>We are still working on our menu</h2>)
}



export default App;
