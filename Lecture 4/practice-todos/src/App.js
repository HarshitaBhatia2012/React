
import { useState } from 'react';
import './App.css';

function App() {
  return (
    <div className='container'>
      <List/>
      <CompanyList/>
      <Counter/>
      <Color/>
    </div>
  );
}

function List()
{
  let todos=[
  {
    "userId": 1,
    "id": 1,
    "title": "delectus aut autem",
    "completed": false
  },
  {
    "userId": 1,
    "id": 2,
    "title": "quis ut nam facilis et officia qui",
    "completed": false
  },
  {
    "userId": 1,
    "id": 3,
    "title": "fugiat veniam minus",
    "completed": false
  },
  {
    "userId": 1,
    "id": 4,
    "title": "et porro tempora",
    "completed": true
  },
  {
    "userId": 1,
    "id": 5,
    "title": "laboriosam mollitia et enim quasi adipisci quia provident illum",
    "completed": false
  },
  {
    "userId": 1,
    "id": 6,
    "title": "qui ullam ratione quibusdam voluptatem quia omnis",
    "completed": false
  },
  {
    "userId": 1,
    "id": 7,
    "title": "illo expedita consequatur quia in",
    "completed": false
  },
  {
    "userId": 1,
    "id": 8,
    "title": "quo adipisci enim quam ut ab",
    "completed": true
  },
  {
    "userId": 1,
    "id": 9,
    "title": "molestiae perspiciatis ipsa",
    "completed": false
  },
  {
    "userId": 1,
    "id": 10,
    "title": "illo est ratione doloremque quia maiores aut",
    "completed": true
}];

return(
  <ul>
    {todos.map((elem)=>{
      return(<Item key={elem.id} item={elem}/>);
    })}
  </ul>
)
}

function Item({item})
{
  return(
    <li className={`${item.completed?"completed" : "notCompleted"}`}>
      {item.title}
    </li>
  )
}

export default App;

/* Write a react program to display todos. Display title for each todo, if completed give color as green and style as strikethrough, else give color as red.

[
  {
    "userId": 1,
    "id": 1,
    "title": "delectus aut autem",
    "completed": false
  },
  {
    "userId": 1,
    "id": 2,
    "title": "quis ut nam facilis et officia qui",
    "completed": false
  },
  {
    "userId": 1,
    "id": 3,
    "title": "fugiat veniam minus",
    "completed": false
  },
  {
    "userId": 1,
    "id": 4,
    "title": "et porro tempora",
    "completed": true
  },
  {
    "userId": 1,
    "id": 5,
    "title": "laboriosam mollitia et enim quasi adipisci quia provident illum",
    "completed": false
  },
  {
    "userId": 1,
    "id": 6,
    "title": "qui ullam ratione quibusdam voluptatem quia omnis",
    "completed": false
  },
  {
    "userId": 1,
    "id": 7,
    "title": "illo expedita consequatur quia in",
    "completed": false
  },
  {
    "userId": 1,
    "id": 8,
    "title": "quo adipisci enim quam ut ab",
    "completed": true
  },
  {
    "userId": 1,
    "id": 9,
    "title": "molestiae perspiciatis ipsa",
    "completed": false
  },
  {
    "userId": 1,
    "id": 10,
    "title": "illo est ratione doloremque quia maiores aut",
    "completed": true
}]
    */


//-------------------------------------------------------NEW TASK -------------------------------------------------------------------

/*
Write a react program to display list of companies, companies with country "USA" should be highlighted. 
Display text "No companies available" if there are no companies in the list
[
  {
    "id": 1,
    "name": "ABC Corporation",
    "address": "123 Main St",
    "zip": "12345",
    "country": "USA",
    "employeeCount": 100,
    "industry": "Technology",
    "marketCap": 1000000000,
    "domain": "abccorp.com",
    "logo": "https://example.com/logo1.png",
    "ceoName": "John Smith"
  },
  {
    "id": 2,
    "name": "XYZ Corp",
    "address": "456 Park Ave",
    "zip": "67890",
    "country": "Canada",
    "employeeCount": 500,
    "industry": "Finance",
    "marketCap": 500000000,
    "domain": "xyzcorp.ca",
    "logo": "https://example.com/logo2.png",
    "ceoName": "Jane Doe"
  },
  {
    "id": 3,
    "name": "Acme Inc.",
    "address": "789 Broadway",
    "zip": "54321",
    "country": "UK",
    "employeeCount": 50,
    "industry": "Retail",
    "marketCap": 25000000,
    "domain": "acmeinc.co.uk",
    "logo": "https://example.com/logo3.png",
    "ceoName": "Michael Johnson"
  },
  {
    "id": 4,
    "name": "Tech Solutions Ltd.",
    "address": "101 Tech Blvd",
    "zip": "13579",
    "country": "Australia",
    "employeeCount": 200,
    "industry": "Technology",
    "marketCap": 800000000,
    "domain": "techsolutions.com.au",
    "logo": "https://example.com/logo4.png",
    "ceoName": "Emily Brown"
  },
  {
    "id": 5,
    "name": "Global Manufacturing",
    "address": "222 Industrial Rd",
    "zip": "56789",
    "country": "USA",
    "employeeCount": 1000,
    "industry": "Manufacturing",
    "marketCap": 1500000000,
    "domain": "globalmfg.com",
    "logo": "https://example.com/logo5.png",
    "ceoName": "Robert White"
  },
  {
    "id": 6,
    "name": "Food Delights",
    "address": "333 Culinary Ave",
    "zip": "24680",
    "country": "Canada",
    "employeeCount": 80,
    "industry": "Food",
    "marketCap": 30000000,
    "domain": "fooddelights.ca",
    "logo": "https://example.com/logo6.png",
    "ceoName": "Sarah Lee"
  },
  {
    "id": 7,
    "name": "Financial Strategies",
    "address": "444 Wealth St",
    "zip": "97531",
    "country": "UK",
    "employeeCount": 150,
    "industry": "Finance",
    "marketCap": 700000000,
    "domain": "financialstrategies.co.uk",
    "logo": "https://example.com/logo7.png",
    "ceoName": "James Anderson"
  },
  {
    "id": 8,
    "name": "EcoTech Solutions",
    "address": "555 Green Rd",
    "zip": "54321",
    "country": "Australia",
    "employeeCount": 300,
    "industry": "Environment",
    "marketCap": 600000000,
    "domain": "ecotechsolutions.com.au",
    "logo": "https://example.com/logo8.png",
    "ceoName": "Sophia Davis"
  },
  {
    "id": 9,
    "name": "Fashion Trends Inc.",
    "address": "666 Style Ave",
    "zip": "13579",
    "country": "USA",
    "employeeCount": 75,
    "industry": "Fashion",
    "marketCap": 35000000,
    "domain": "fashiontrends.com",
    "logo": "https://example.com/logo9.png",
    "ceoName": "William Johnson"
  },
  {
    "id": 10,
    "name": "Healthcare Solutions",
    "address": "777 Wellness Rd",
    "zip": "24680",
    "country": "Canada",
    "employeeCount": 400,
    "industry": "Healthcare",
    "marketCap": 900000000,
    "domain": "healthcaresolutions.ca",
    "logo": "https://example.com/logo10.png",
    "ceoName": "Olivia Martin"
}]
    */

let companies=[
  {
    "id": 1,
    "name": "ABC Corporation",
    "address": "123 Main St",
    "zip": "12345",
    "country": "USA",
    "employeeCount": 100,
    "industry": "Technology",
    "marketCap": 1000000000,
    "domain": "abccorp.com",
    "logo": "https://example.com/logo1.png",
    "ceoName": "John Smith"
  },
  {
    "id": 2,
    "name": "XYZ Corp",
    "address": "456 Park Ave",
    "zip": "67890",
    "country": "Canada",
    "employeeCount": 500,
    "industry": "Finance",
    "marketCap": 500000000,
    "domain": "xyzcorp.ca",
    "logo": "https://example.com/logo2.png",
    "ceoName": "Jane Doe"
  },
  {
    "id": 3,
    "name": "Acme Inc.",
    "address": "789 Broadway",
    "zip": "54321",
    "country": "UK",
    "employeeCount": 50,
    "industry": "Retail",
    "marketCap": 25000000,
    "domain": "acmeinc.co.uk",
    "logo": "https://example.com/logo3.png",
    "ceoName": "Michael Johnson"
  },
  {
    "id": 4,
    "name": "Tech Solutions Ltd.",
    "address": "101 Tech Blvd",
    "zip": "13579",
    "country": "Australia",
    "employeeCount": 200,
    "industry": "Technology",
    "marketCap": 800000000,
    "domain": "techsolutions.com.au",
    "logo": "https://example.com/logo4.png",
    "ceoName": "Emily Brown"
  },
  {
    "id": 5,
    "name": "Global Manufacturing",
    "address": "222 Industrial Rd",
    "zip": "56789",
    "country": "USA",
    "employeeCount": 1000,
    "industry": "Manufacturing",
    "marketCap": 1500000000,
    "domain": "globalmfg.com",
    "logo": "https://example.com/logo5.png",
    "ceoName": "Robert White"
  },
  {
    "id": 6,
    "name": "Food Delights",
    "address": "333 Culinary Ave",
    "zip": "24680",
    "country": "Canada",
    "employeeCount": 80,
    "industry": "Food",
    "marketCap": 30000000,
    "domain": "fooddelights.ca",
    "logo": "https://example.com/logo6.png",
    "ceoName": "Sarah Lee"
  },
  {
    "id": 7,
    "name": "Financial Strategies",
    "address": "444 Wealth St",
    "zip": "97531",
    "country": "UK",
    "employeeCount": 150,
    "industry": "Finance",
    "marketCap": 700000000,
    "domain": "financialstrategies.co.uk",
    "logo": "https://example.com/logo7.png",
    "ceoName": "James Anderson"
  },
  {
    "id": 8,
    "name": "EcoTech Solutions",
    "address": "555 Green Rd",
    "zip": "54321",
    "country": "Australia",
    "employeeCount": 300,
    "industry": "Environment",
    "marketCap": 600000000,
    "domain": "ecotechsolutions.com.au",
    "logo": "https://example.com/logo8.png",
    "ceoName": "Sophia Davis"
  },
  {
    "id": 9,
    "name": "Fashion Trends Inc.",
    "address": "666 Style Ave",
    "zip": "13579",
    "country": "USA",
    "employeeCount": 75,
    "industry": "Fashion",
    "marketCap": 35000000,
    "domain": "fashiontrends.com",
    "logo": "https://example.com/logo9.png",
    "ceoName": "William Johnson"
  },
  {
    "id": 10,
    "name": "Healthcare Solutions",
    "address": "777 Wellness Rd",
    "zip": "24680",
    "country": "Canada",
    "employeeCount": 400,
    "industry": "Healthcare",
    "marketCap": 900000000,
    "domain": "healthcaresolutions.ca",
    "logo": "https://example.com/logo10.png",
    "ceoName": "Olivia Martin"
}
];

function CompanyList()
{
  // TRY COMMENTING OUT THE COMPANIES ARRAY KA CONTENT AND KEEP THE ARRAY EMPTY TO SEE TGHE LOGIC WRITTEN ON LINE 438
  
  return (companies.length===0)? (<h1>No companies Available</h1>) :(
      <ul>
        {companies.map((elem)=>{return(
            <Company key={elem.id} company={elem}/>
        )})}
        
      </ul>
    );
}

function Company({company})
{
  
  return (
    <li className={`${company.country==="USA"? "highlight" : ""}`}>
      {company.name}
    </li>
  )
}


//-----------------------------------------NEW TASK: LEARNING useState-------------------------------------------------------------


function Counter()
{
  function handleClick()
{
  // setCount(count+1);
  // setCount(count+1);
  // setCount(count+1);
  //above way of writing will lead to stale state problem

  //we write as follows
  setCount((count)=>count+1);
  setCount((count)=>count+1);
  setCount((count)=>count+1);


}
  // let count =3;    this is vanilla js. WIll not work in react.
  let [count, setCount] = useState(5); 
  return(
    <div>
      {/* <button onClick={()=> setCount(count+1)}>Click</button> */}
      <button onClick={handleClick}>Click</button>
      <p>Count : {count}</p>
    </div>
  )
}

// state is a memory of your component, if a value is going to be changed in future, use state otherwise dont.
// in react, you dont call function directly in your event listeners, you give a callback i.e. reference of a function
// onClick={alert("hello")} // this will call function onreload, will not wait for click to happen


//--------------------------------------NEW TASK-------------------------------------------------------------------------
// CREATE 3 BUTTONS, EACH HAVING A COLOR NAME, BUTTON KE CLICK PAR UPDATE A TEXT: "Selected color is: {color}". USE STATE LOGIC TO DO


function Color()
{
  let [color, setColor]= useState("");
  console.log(color)
  function handleClick(e)
  {
      setColor(e.target.innerText);

  }
  return(
    <>
    <div>
      {/* <button onClick={()=>handleClick('Red')} >Red</button>
      <button onClick={()=>handleClick('Blue')}>Blue</button>
      <button onClick={()=>handleClick('Yellow')}>Yellow</button> 
      THIS WAY OF WRITING IS WRONG, IF KUCH COLOR CHANGE KRNA HAI TOH 2 BAAR KARNA PADEGA*/}

        <button onClick={handleClick} style={{backgroundColor:'red' }}>Red</button>
        <button onClick={handleClick} style={{backgroundColor:'blue'}}>Blue</button>
        <button onClick={handleClick} style={{backgroundColor:'yellow'}}>Yellow</button>
        {/* in style, you use 2 curly braces. one is for your javascript mode, second is for javascript object, ie key value pairs  */}

    </div>
    {color===""? <h3>No color is selected yet</h3> : 
    <h3>Selected color is: <span style={{color:color}}>{color}</span></h3>}
      
    </>
  )
}