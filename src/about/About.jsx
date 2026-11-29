import Navbar from "../Navbar.jsx";
import "./About.css"

function About() {
    return (
        <>
        <Navbar />
            <div id = "about">
            <h2>Hey guys, I'm Jeff!</h2>
            <p>You may also know me as downloadableduck. I'm an American open-source software engineer and the lead member of the Pets Team. I'm fluent in the following languages: <br></br>
                • Java <br></br>
                • HTML<br></br>
                • CSS<br></br>
                • Python<br></br>
                • GML<br></br>
                • Groovy <br></br>

                As well as a little bit of Go and JavaScript. I mainly do Minecraft stuff, but I'm looking forward to diversifying my knowledge in the future and working on software outside of Minecraft - that is party what this website was about, learning web dev, becoming more familiar with HTML and CSS, and branching off of just Minecraft stuff. Some other things you might want to know about me: <br></br>
                • My favorite language that I have ever worked with is Java.<br></br>
                • I'm an avid gamer, I play a lot of bedwars, skywars, and other various PVP games, especially on Hypixel.<br></br>
                • I write dystopian books as a hobby. None are published, but its fun!<br></br>
                • i use arch btw<br></br>
                • My favorite modloader that I have worked with is Fabric, its just a lot less buggy than Forge, and a lot more lightweight and easy to use than Neoforge.<br></br>
            </p>
            <h2>The Project & the Team</h2>
            <p>I started the team around March 2026 and submitted Pets Mod for review on Modrinth, although Pets Mod had been in development at that point for about a month. Sortly after, I changed the icon, added support for addons, and added a Neoforge build. The goal in the beginning was to go crazy with it - add new pets, new features, do some fun things. Since then, the goal has changed - instead, we are trying preserve the vanilla feel with things like Networking. The addons are our new way of doing wacky and funny things with the game!</p>
                <h2>Licensing</h2>
                <p>The project and all of its works is licensed MIT. However, if you do something cool inspired by or that uses our code or assets, I'd love to check it out!</p>
                <h2>AI Usage in Code</h2>
                <p>AI is a great tool and can help developers make better, more accessible, and higher quality programs. That is why AI is used to help me debug and backport this mod to earlier Minecraft versions. All of the original Pets Mod code is handwritten, and all of it on modern is as well - but it has been translated over to older versions by OpenCode to save me many many hours of working on translating between versions. Additionally, it played a role in helping me set up networking as well as doing the translations and helping debug this website. None of the assets or text had any AI usage in them.</p>
                <p id = "warning-text">Warning! The next sections go into more technical detail about how Pets Mod and things like Pets Networked work in order to document them.</p>
                <h2>How it Works</h2>
                <p>Basically, at the very base, when you are connected to a Minecraft server, there are two Level objects: ClientLevel and ServerLevel. The ClientLevel works on things like rendering and keeping up with the server, while the ServerLevel does actual logic and other events and broadcasts that to the client. However, for the client and server to be in perfect sync, entities must exist on the ClientLevel as well, so the player's client can render them and process interactions. Pets Mod takes advantage of this by spawning an entity just on the ClientLevel. Generally, this wouldn't work - the client would send a Packet, (basically a message containing various information about the client's state) the server would see the entity, and despawn it, which would be reflected back on the client, and the pet would disappear. However, we can stop the server from being aware of this by cancelling the packet containing the pet's data before it even sends. <br></br>This sounds risky and likely to trigger the anticheat, but in reality, the server has no idea the pet even exists. All logic is run on the client, and the server and client keep communicating synchronously, without the server ever knowing that your pet exists.</p>
                <h2>Networking</h2>
                <p>Pets Networked was a bit tricky to make, but in the end it is actually quite simple. We use a third-party service known as Ably to send custom packets between clients, completely avoiding the Minecraft server at all. The clients then can create replicas of the entity on each other's sides, allowing you to see each other's pets. Once again, sounds risky going around the Minecraft server, but once again, all normal vanilla packets continue working synchronously, and the server is never made aware of these pets.</p>
            </div>
        </>
    )
}

export default About;