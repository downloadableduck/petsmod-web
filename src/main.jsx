import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter, Routes, Route, HashRouter} from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Download from "./download/Download.jsx";
import Develop from "./develop/Develop.jsx";
import About from "./about/About.jsx";
import Contact from "./contact/Contact.jsx";
import Discuss from "./discuss/Discuss.jsx";
import NotFound from "./notfound/NotFound.jsx";

createRoot(document.getElementById('root')).render(
    <StrictMode>
    <BrowserRouter>
        <Routes>
            <Route path = "/petsmod-web" element={<App />}/>
            <Route path="/" element={<App />} />
            <Route path="/download" element={<Download />} />
            <Route path = "/develop" element = {<Develop />} />
            <Route path = "/about" element = {<About />} />
            <Route path = "/contact" element = {<Contact />} />
            <Route path = "discuss" element={<Discuss/>} />
            <Route path = "/testing" element = {<NotFound/>} />
            <Route path = "*" element={<NotFound />} />
        </Routes>
    </BrowserRouter>
        <HashRouter>
            <Routes>
                <Route path = "/notfound" element = {<NotFound />} />
            </Routes>
        </HashRouter>
    </StrictMode>
)