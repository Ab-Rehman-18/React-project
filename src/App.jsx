import {useState} from "react";
import axios from "axios";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  const [query , setQuery] = useState("");
  const [repos , setRepos] = useState([]);
  const [name , setName] = useState("Abdul Rehman 🎭");

  const nameChange=() =>{
    setName("Rajput 🗿");
  }

  const Cars=[
    {
      Name :"BMW 7 series",
      imgURL:"https://i.ytimg.com/vi/Rqlntdzu0W0/maxresdefault.jpg"
    },
    {
    Name: "Audi A4",
    imgURL: "https://i.ytimg.com/vi/y2aSUjUN3BM/hqdefault.jpg" 
  }
  ]

  const searchGithub = async (e) => {
    e.preventDefault();

    if (!query) return;

    const response = await axios.get(
      `https://api.github.com/search/repositories?q=${query}`
    );

    setRepos(response.data.items);
  }
  return(
    <>
    <div>

      <Header name={name} setName={setName} />
      <h1>Name : {name}</h1>
      <button onClick={nameChange}>Change</button>
      <hr />
    </div>
    <h1>Git Hub Repositories 👨🏻‍💻</h1>
    <form onSubmit={searchGithub}>
      <input 
      type="text"
      placeholder="Search Repo..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit">Search</button>
    </form>
    <hr />
    {repos.map((repo) => (
      <div key={repo.id}>
        <h4>{repo.name}</h4>
        <p>🌟{repo.stargazers_count}</p>
        <a href={repo.html_url} target="_blank">
        View Repository 🔗
        </a>
      </div>
    ))}
    <hr/>
    {Cars.map((car,index) =>(
      <div key={index}>
        <h1>Name:{car.Name}</h1>
        <img src={car.imgURL} alt={car.Name} width={200}/>
      </div>
    ))}
    <hr />
    <Footer />

    </>
  );
}
export default App;