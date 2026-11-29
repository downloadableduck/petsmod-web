import './Develop.css'
import htmlUrl from './index.html?url'
import Navbar from "../Navbar.jsx";

function Develop() {
    return (
        <>
            <Navbar/>
            <h1 id="warning">Warning!</h1>
            <p id="warning-text">Knowledge in both Java and Minecraft modding is heavily recommended, although not
                necessarily required. Proceed with caution!</p>
            <p id="guide"></p>
            <iframe
                id="develop-page-text"
                src={htmlUrl}
                title="Development Guide"
                style={{
                    display: "block",
                    width: '40%',
                    height: '800px',
                    border: 'none',
                    backgroundColor: 'black',
                    marginLeft: 'auto',
                    marginRight: 'auto'
                }}
            />
        </>
    )
}

export default Develop