import Navbar from "../Navbar.jsx";
import duck from "../assets/duck.gif"
import './NotFound.css'

function NotFound() {
    return (
        <>
            <Navbar />
            <h1>404 Not Found</h1>
            <p>This page was not found! Try heading back to home.</p>
            <img alt="duck walking" src = {duck} id = "duck-gif"></img>
            <p>If you were redirected here from a button on this site, I'd suggest reporting this issue on the GIthub!</p>
        </>
    )
}

export default NotFound;