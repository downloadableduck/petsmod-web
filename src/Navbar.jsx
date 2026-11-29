import {useEffect, useState} from 'react'
import petsmodLogo from './assets/petsmod.png'
import './Navbar.css'
import github from "./assets/github.png";
import modrinth from "./assets/modrinth.png"
import curseforge from "./assets/curseforge.png"

function Navbar() {
    const [count, setCount] = useState(0)
    const [pressed , setPressed] = useState(false)

    const press = () => {
        setPressed(!pressed)
    }

    const sources = "</>"

    return (
        <>
            <div id = "fakenavbar"></div>
            <div id="sidebar" className={pressed ? 'open' : ''}>
                    <div className="navbar-buttons">
                        <a href = "https://github.com/downloadableduck/petsmod">
                        <img src = {github} alt="github" id = "github" width = "64" height = "64" className="icons"></img>
                        </a>
                        Github
                    </div>
                    <div className="navbar-buttons">
                        <a href = "https://modrinth.com/mod/pets-mod">
                            <img src = {modrinth} alt = "modrinth" id = "modrinth" width = "64" height = "64" className="icons"></img>
                        </a>
                        Modrinth
                    </div>
                <div className="navbar-buttons">
                    <a href = "https://www.curseforge.com/minecraft/mc-mods/pets-mod">
                        <img src = {curseforge} alt = "curseforge" id = "curseforge" width = "64" height = "64" className="icons"></img>
                    </a>
                    Curseforge
                </div>
                <div id = "other-buttons">
                    <div id = "close" className = "other-buttons" onClick = {press}>↩</div>
                    <a id = "donate" className = "other-buttons" href = "https://buymeacoffee.com/downloadableduck">$</a>
                    <a id = "sources" className = "other-buttons" href = "https://github.com/downloadableduck/petsmod-web/tree/v2">{sources}</a>
                </div>
            </div>
            <div id="navbar">
                <div id = "hamburger" onClick = {press}>☰</div>
                <a href = "/" id = "home">
                    <img src={petsmodLogo} alt="Home" width = "64" height = "64"></img>
                </a>
                <a href = "/download">Download</a>
                <a href = "/develop">Develop</a>
                <a href = "/discuss">Discuss</a>
                <a href = "/about">About</a>
                <a href = "/contact">Contact</a>
            </div>
        </>
    )
}

export default Navbar
