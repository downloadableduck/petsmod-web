import {useEffect, useState} from 'react'
import './Download.css'
import Navbar from "../Navbar.jsx";

function Download() {
    const [versions, setVersions] = useState([]);
    const [selectedVersion, setSelectedVersion] = useState("26.3");
    const [modloaders, setModloaders] = useState([]);
    const [selectedModloader, setSelectedModloader] = useState("fabric");
    const [selectedAddon, setSelectedAddon] = useState("pets-natural");
    const [addonVersions, setAddonVersions] = useState([]);
    const [addonModloaders, setAddonModloaders] = useState([]);
    const [selectedAddonVersion, setSelectedAddonVersion] = useState("26.3");
    const [selectedAddonModloader, setSelectedAddonModloader] = useState("fabric");
        /**bl = whether to load an addon
         * string = addon project id*/
        async function getVersions(bl, string) {
            const response = await fetch("https://api.modrinth.com/v2/project/" + string);
            const data = await response.json();
            const versionsWithoutSnapshots = data.game_versions.filter(version => !version.toLowerCase().includes("snapshot") && !version.toLowerCase().includes("pre") && !version.toLowerCase().includes("rc"));
            versionsWithoutSnapshots.sort((a, b) => {
                const aIsBad = /^(a|b|c|inf)/i.test(a);
                const bIsBad = /^(a|b|c|inf)/i.test(b);
                if (aIsBad && !bIsBad) return 1;
                if (!aIsBad && bIsBad) return -1;
                return b.localeCompare(a, undefined, {numeric: true, sensitivity: 'base'});
            });
            if (!bl) {
                setVersions(versionsWithoutSnapshots);
            } else {
                setAddonVersions(versionsWithoutSnapshots);
            }
            return versionsWithoutSnapshots;
        }


        async function getModloaders(bl, string) {
            const response = await fetch("https://api.modrinth.com/v2/project/" + string);
            const data = await response.json();
            if (!bl) {
                setModloaders(data.loaders);
            } else {
                setAddonModloaders(data.loaders)
            }
            return (data.loaders);
        }

    useEffect(() => {
        getVersions(false, "pets-mod");
        getVersions(true, "pets-natural")
        getModloaders(false, "pets-mod");
        getModloaders(true, "pets-natural")
    }, [])

    const download = async (boolean, string) => {
        let params = null;
        if (!boolean) params = new URLSearchParams({
                game_versions: JSON.stringify([selectedVersion]),
                loaders: JSON.stringify([selectedModloader]),
            })
        else params = new URLSearchParams({
            game_versions: JSON.stringify([selectedAddonVersion]),
            loaders: JSON.stringify([selectedAddonModloader]),
        })
        const response = await fetch(`https://api.modrinth.com/v2/project/` + string + `/version?${params.toString()}`);
        const versions = await response.json();
        if (versions.length > 0) {
            window.location.href = versions[0].files[0].url;
        } else {
            alert("No build found for Minecraft version " + selectedVersion + " and modloader " + selectedModloader + "!");
        }
    }

    return (
        <>
            <Navbar />
            <h1>Thank you for downloading Pets Mod</h1>
            <p>Choose a Minecraft version and modloader below.</p>
            <div className="dropdown-container">
            <select id = "version-dropdown" value = {selectedVersion} className="dropdowns" onChange={(e) => setSelectedVersion(e.target.value)}>
                {versions.map(version => (
                    <option name ={version} key={version} value={version}>{version}</option>
            ))}
            </select>
            <select id = "modloader-dropdown" value = {selectedModloader} className="dropdowns" onChange={(e) => setSelectedModloader(e.target.value)}>
                {modloaders.map(loader => (
                    <option key={loader} value={loader}>{loader}</option>
                ))}
            </select>
                <button onClick = {() => download(false, "pets-mod")} id = "download-button" className="download-button">Download</button>
            </div>
            <h1 id = "further">Want to take it further?</h1>
            <p id = "download-addons">Download official add-ons!</p>
            <div className="dropdown-container">
            <select id = "addon-dropdown" className="dropdowns" onChange={(e) => {
                setSelectedAddon(e.target.value)
                getModloaders(true, e.target.value)
                getVersions(true, e.target.value)
            }}>
                <option key = "pets-natural" value = "pets-natural">pets-natural</option>
                <option key = "pets-earth" value = "pets-earth">pets-earth</option>
                <option key = "cobblepets" value = "cobblepets">cobblepets</option>
                <option key = "dungeon-pets" value = "dungeon-pets">dungeon-pets</option>
            </select>
            <select id = "addon-modloader-dropdown" value = {selectedAddonModloader} onChange = {(e) => {
                setSelectedAddonModloader(e.target.value)
                getModloaders(true, selectedAddon)
                getVersions(true, selectedAddon)
            }} className="dropdowns">
                {addonModloaders.map(loader => (
                    <option key={loader} value={loader}>{loader}</option>
                ))}
            </select>
            <select id = "addon-version-dropdown" value = {selectedAddonVersion} onChange={(e) => {
                setSelectedAddonVersion(e.target.value)
            }} className="dropdowns">
                {addonVersions.map(version => (
                    <option key={version} value={version}>{version}</option>
                ))}
            </select>
            <button onClick = {() => download(true, selectedAddon)} id = "download-button2" className="download-button">Download</button>
            </div>
        </>
    )
}

export default Download;