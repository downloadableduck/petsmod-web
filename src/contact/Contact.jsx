import Navbar from "../Navbar.jsx";
import "./Contact.css"
import {useState} from "react";

function Contact() {

    const [name, setName] = useState("");
    const [message, setMessage] = useState("");

    function randomFrom() {
        const list = ["King Bob of Slovakia", "Sans", "Britain", "your mom", "Juan", "me", "Your #1 Hater", "null", "You stole a turkey from Jeff Bezos again", "a potato"]
        return list[Math.floor(Math.random() * list.length)];
    }

    function randomMessage() {
        const list = ["yo bro nice mod", "plz make version for 20w46a quilt", "networking broke again", "addon serialization broke again", "your asm calls suck", "java.lang.NullPointerException: Cannot invoke \"message.send()\" because \"message\" is null", "I want my turkey back!"]
        return list[Math.floor(Math.random() * list.length)];
    }

    async function sendMessage() {
        let endpoint = "https://formspree.io/f/xvkanzqe"
        let response = await fetch(endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, message })
        })
        if (response.ok) {
            alert("Your message has been sent! (Please note that I cannot respond to these as they are routed through my personal email, but I can still see them!")
        } else {
            alert("Failed to send a message " + response.message + ". If this continues to happen, please open an issue/discussion on Github.")
        }
    }

    return (
        <>
            <Navbar />
            <div id = "from">
            <p>From: </p>
            <input placeholder={randomFrom()} onChange={(e) => setName(e.target.value)}></input>
            </div>
            <div id = "message">
                <p>Message: </p>
                <textarea id = "message-box" placeholder={randomMessage()} onChange={(e) => setMessage(e.target.value)} style={{ width: "50vw", height: "50vh"}}></textarea>
            </div>
            <div id = "send" onClick = {sendMessage}>Send</div>
            <div id = "warning-text">I cannot respond to these messages as they are routed through my personal email!</div>
            <p id = "warning-text-text">If you want to contact me and get a response, open an issue or discussion on the Github!</p>
        </>
    )
}

export default Contact;