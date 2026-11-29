import Navbar from "../Navbar.jsx";
import {Link} from "react-router-dom";

function Discuss(){
    return (
        <>
            <Navbar />
            <h2>Discuss Pets Mod with other community members</h2>
            <div id = "boxcontainer">
            <div className = "box">Write a comment about us on Curseforge
                <Link className = "internalbox" to = "https://www.curseforge.com/minecraft/mc-mods/pets-mod/comments">Write a Comment</Link>
            </div>
            <div className = "box">Report an issue or open a discussion on our Github
                <Link className="internalbox" to = "https://github.com/downloadableduck/petsmod">View our Github</Link>
            </div>
            <div className="box">Contact me Directly
                <Link className="internalbox" to = "/contact/">Contact Me</Link>
            </div>
            </div>
        </>
    )
}

export default Discuss;