import { useState } from "react"
import "./App.css"

const App = () => {

  const[username,setUsername] = useState("");
  const [user,setUser] = useState(null);
  const [error,setError] = useState("");
  const [loading,setLoading] = useState(false)

  async function searchUser(e){
    e.preventDefault();
    try{
      setLoading(true);
    let url = `https://api.github.com/users/${encodeURIComponent(username)}`
    const res = await fetch(url);
    if(!res.ok){
      throw new Error("User not found");
    }
    const data = await res.json();
    setUser(data);
    console.log(data)
  }

    catch(err){
      setError(err.message)
    }
    finally{
         setLoading(false);
    }
  }
  return (
    <>
      <div className="container">
          <h1>Github Profile Viewer</h1>
          <form onSubmit={searchUser}>
             <input type = "search" value = {username}
               onChange={(e)=>setUsername(e.target.value)}
             />
             <button>Search</button>
          </form>

          <div className="profile">
            {user && (
              <div className="profile-data">
                  <img src={user.avatar_url} alt="" />
                  <h2>{user.login}</h2>
                  <h2>{user.name}</h2>
                  <a href = {user.html_url} target = "_blank">View Github Profile</a>
              </div>

            )}

          </div>
      </div>
    </>
  )
}

export default App
