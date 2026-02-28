import './App.css';

// import profile from './logo.svg'; this will only work when the image is kept in the src folder, if kept in public folder then write like we have written in function Avatar

function App() {
  return (
    <div className='container'>
      <div className='card'>
    <Avatar />
    <Introduction />
    <SkillList />  
    </div>
    </div>
  );
}
function Avatar()
{
   return <img src='profile.jpg' alt='not found' className='img'></img>
  // return <img src={profile} alt='not found' className='img'></img>
}

function Introduction()
{
  return(
    <div>
      <h3>SGT</h3>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, nobis.</p>
    </div>
  );
}

function SkillList()
{
  let skills= ["Javascript", "TypeScript", "HTML", "CSS"];
  return (
    <ul>
      {/* <Skill skill="Javascript"/>
      <Skill skill="TypeScript"/>
      <Skill skill="HTML"/>
      <Skill skill="CSS"/> */}

      {skills.map((elem)=> (<Skill  skill={elem} key={elem
        
      }/>))
}
    </ul>
  );
}

function Skill(props)
{
  console.log(props.skill);
  return <li>{props.skill}</li>
}
export default App;
