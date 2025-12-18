import React from "react";

function Header({name , setName}) {
   return (
    <div>
      <h1>I am Hearder </h1>
      <hr />
      <h1>Name: {name}</h1>
      <button onClick ={() => setName("Rajput 💎")}>Change </button>
    </div>
   )
}
export default Header;