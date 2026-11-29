import {useEffect, useState} from 'react'
import './App.css'
import Navbar from "./Navbar.jsx";
import github from "./assets/github.png"
import {Link} from "react-router-dom";

function App() {
  const [count, setCount] = useState(0);
  const [modrinthDownloads, setModrinthDownloads] = useState(0);

  useEffect(() => {
      async function getModrinthDownloads() {
          const response = await fetch("https://api.modrinth.com/v2/project/pets-mod");
          const data = await response.json();
          setModrinthDownloads(data.downloads);
          return data.downloads;
      }
      getModrinthDownloads()
  })

  return (
    <>
        <Navbar />
        <div id="Text">
          <h1>The Pets Project</h1>
            <p>Brings custom, client-sided pets into Minecraft! Supports every version through Minecraft: Beta.</p>
        </div>
            <div id = "boxcontainer">
                <div className="box" id = "discuss">View source code, make suggestions, contribute to the project, and chat with other community members
                    <Link to = "/discuss" className="internalbox">Discuss</Link>
                </div>
                <div className="box" id = "download">Download Pets Mod for your appropriate Minecraft version
                        <Link to = "/download" className="internalbox">
                            Download</Link>
                </div>
                <div className="box" id = "develop">Develop your own Pets Mod add-on and add your own pets to the game
                    <Link to = " /develop" className="internalbox">Develop</Link>
                </div>
            </div>
        <h1 id = "learn-more">Want to learn more?</h1>
        <p>Just keep scrolling and we'll tell you all about the project.</p>
        <p className="right-text">The Pets Project is a series of open-source, community-driven mods for Minecraft designed to bring custom pets into your game. It was made out of the fact that pets are an important part of Minecraft, and multiplayer servers heavily lack the fun of having a pet by your side. Additionally; the project has opened up many opportunities for adding completely custom mobs into the game, like ducks, penguins, and raccoons. It sits at {modrinthDownloads} downloads on Modrinth!</p>
        <p className="left-text">Download it on <a href = "https://www.curseforge.com/minecraft/mc-mods/pets-mod">Curseforge</a>, <a href = "https://modrinth.com/mod/pets-mod">Modrinth</a>, or view the source code on <a href = "https://github.com/downloadableduck/petsmod">GitHub</a>!</p> <p className= "left-text">You can also contribute to the project by opening a pull request or suggesting improvements on the Github discussions page.</p>
        <p className = "right-text">Have friends? Want to see their pets? Pets Mod 0.8.0, available for Minecraft 26.1 and above as well as Minecraft 1.8.9, routes custom packets through Ably, a third-party server, allowing the clients to communicate with each other - meaning you and your friends can all see each others pets! Just let me know if you run into any issues - networking can be tricky sometimes, so always make sure to report issues and use the latest builds of Pets Mod!</p>
        <p className="left-text">Pets Mod has various features that allow you to customize your pet! You can set individual skins and names for each pet,</p> <p className = "left-text">either through commands or our custom config screen.</p>
        <p className="right-text">Like to keep on the bleeding edge of things? Pets Mod has an auto updater feature - but not without your consent! It will automatically let you know when a new release is out, and give you the option to automatically install it.</p>
        <p className="left-text">Pets Mod 0.8.6 introduced an API (although it was stabilized in 0.8.7) that allows you to add your own custom pets</p><p className = "left-text"> to the game. A bit of prior coding and Java knowledge is recommended, but it is certainly doable without - check out the</p> <p className = "left-text"> Develop section for documentation!</p>
        <p className = "right-text">The project even got <a href = "https://modrinth.com/collection/KbUHdJKD">featured on Modrinth</a> when it was released!</p>
        <p className="left-text">Pets Mod supports every major version and nearly every modloader for modern Minecraft version through Beta. Check it out!</p>
    </>
  )
}

export default App
