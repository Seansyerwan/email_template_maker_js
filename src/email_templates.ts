export function update_date(date: Date): Date {
	const timestamp = date.getTime();
	const updatedTimestamp = timestamp + (7 * 24 * 60 * 60 * 1000); //add 7 days with milliseconds.
	return new Date(updatedTimestamp);

}

export class gen_event{
	private name: string; //attribute
	private desc: string; //attribute
	private time: string; //attribute
	private location: string; //attribute
	private collaborator: string; //attribute
	
	
	/*
	* Constructor for creation of generic events
	* @param name and description of event
	* @return generic event
	*/
	constructor(name: string, desc: string, time: string, location: string, collaborator?: string){
		this.name = name;
		this.desc = desc;
		this.time = time;
		this.location = location;
		this.collaborator = collaborator || "N/A";
	}

	//getter for name variable
	public get getName(): string{
		return this.name;
	}
	
	//getter for desc variable
	public get getDesc(): string{
		return this.desc;
	}

	//getter for time variable
	public get getTime(): string{
		return this.time;
	}
	
	//getter for location variable
	public get getLocation(): string{
		return this.location;
	}

	//getter for collaborator variable
	public get getCollaborator(): string{
		return this.collaborator;
	}

	//setter for name variable
	public set setName(name: string){
		this.name = name;
	}

	//setter for desc variable
	public set setDesc(desc: string){
		this.desc = desc;
	}

	//setter for time variable
	public set setTime(time: string){
		this.time = time;
	}

	//setter for location variable
	public set setLocation(location: string){
		this.location = location;
	}

	//setter for collaborator variable
	public set setCollaborator(collaborator: string){
		this.collaborator = collaborator;
	}
	
}

export class common_event extends gen_event{} //same thing but for tables

export class email_reader {
	private gen_result: gen_event[];
	private common_result : common_event[];
	private output: string;

	/*
	* Constructor for email reader
	* @param N\A
	* @return email_reader class
	*/
	constructor(){
		this.gen_result = [];
		this.common_result = [];
		this.output = "";
	}

	//getter for output variable
	public get getOutput(): string{
		return this.output;
	}

	public set setOutput(output : string){
		this.output = output;
	}

	format(): void {
		for (const event of this.gen_result){
		var _result : string ="";
		_result += `<h3>${event.getName}</h3>\n\n`;
		if(event.getCollaborator !== "N/A"){
			_result += `<h4>In collaboration with ${event.getCollaborator}</h4>\n`;
		}
		_result += `<p>${event.getDesc}</p> <p>This event is taking place at <mark>${event.getTime}</mark> <b>Located in ${event.getLocation}</b></p>\n\n`;
		this.output += _result + "<hr>\n";
		}

		for (const event of this.common_result){
		
		var _result : string = `"<table style="width:100%">
		<tr>
		<th>Name</th>
		<th>Description</th>
		<th>Date and Time</th>
		<th>Location</th>
		<th>Collaborators</th>
		</tr>
		"`;
		_result += `<tr><td>${event.getName}</td><td>${event.getDesc}</td><td>${event.getTime}</td><td>${event.getLocation}</td><td>${event.getCollaborator}</td></tr>\n`;
		this.output += _result;
	}

		this.output += "</table>\n";
	}

	add_genEvent(name: string, desc: string, time: string, location: string, collaborator?: string): void {
		const _event : gen_event= new gen_event(name, desc, time, location, collaborator);
		this.gen_result.push(_event);
		this.format(); 
	}

	add_commonEvent(name: string, desc: string, time: string, location: string, collaborator?: string): void {
		const _event : common_event= new common_event(name, desc, time, location, collaborator);
		this.common_result.push(_event);
		this.format();
	}

}

