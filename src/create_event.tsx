import { useState } from "react";
import "./email_templates";

const Create_event = () => 
{
    const [name, setName] = useState<string>(""); //name of event
    const [desc, setDesc] = useState<string>(""); //description of event
    const [time, setTime] = useState<string>(""); //time of event
    const [location, setLocation] = useState<string>(""); //location of event
    const [collaborator, setCollaborator] = useState<string>("N/A"); //collaborator of event
    
    
    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        console.log("Event created: " + name + ", " + desc + ", " + time + ", " + location + ", " + collaborator);
    }

    return(
    
    <>
    <title><b>Create Event</b></title>

    <header>Fill in details for your event below</header>
    <form onSubmit={handleSubmit}>

    <input 
    type = "text"
    id = "name"
    placeholder="Event Name"
    onChange={(e) => setName((e.target as HTMLInputElement).value)}
    required
    />

    <input 
    type = "text"
    id = "desc"
    placeholder="Event Description"
    onChange={(e) => setDesc((e.target as HTMLInputElement).value)}
    required
    /><br/>

    <label htmlFor="time">Enter as YYYY-MM-DDTHH:MM</label><br/>
    <input
    type = "text"
    id = "time"
    placeholder = "Date/Time"
    onChange={(e) =>setTime((e.target as HTMLInputElement).value)}
    required/><br/>

    <input 
    type = "text"
    id = "location"
    placeholder="Event Location"
    onChange={(e) => setLocation((e.target as HTMLInputElement).value)}
    required
    />

    <input 
    type = "text"
    id = "collaborator"
    placeholder="Event Collaborator"
    onChange={(e) => setCollaborator((e.target as HTMLInputElement).value)}
    />

    <button type="submit">Submit</button>
    </form>
    </>
    
    );
}

export default Create_event;