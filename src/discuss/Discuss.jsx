import Navbar from "../Navbar.jsx";
import {Link} from "react-router-dom";

function Discuss(){
    return (
        <>
            <Navbar />
            <h2>Discuss Pets Mod with other community members</h2>
            <div id = "boxcontainer">
            <div className = "box">Write a comment about us on Curseforge
                <a className = "internalbox" href = "https://www.curseforge.com/minecraft/mc-mods/pets-mod/comments">Write a Comment</a>
            </div>
            <div className = "box">Report an issue or open a discussion on our Github
                <a className="internalbox" href = "https://github.com/downloadableduck/petsmod">View our Github</a>
            </div>
            <div className="box">Contact me Directly
                <Link className="internalbox" to = "/contact/">Contact Me</Link>
            </div>
            </div>
        </>
    )
}

export default Discuss;