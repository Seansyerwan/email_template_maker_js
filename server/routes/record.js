import express from 'express';

//to connect to database
import connectDB from '../db.js';

//to convert id from string to object id for _id
import { ObjectId } from 'mongodb';


//express router for the purpose of defining routes, middleware to control requests with path /record
const router = express.Router();


//get route for slash.  (find all, return as array)
router.get("/", async (req , res) =>{
    const db = await connectDB();
    let collection = await db.collection("records");
    let results = await collection.find({}).toArray(); //getting the data and converting to array.
    res.send(results).status(200); //HTTP OK
});


//get route for specific id of a template
router.get("/:id", async (req , res) =>{
    const db = await connectDB();
    let collection = await db.collection("records");
    let query = {_id: new ObjectId(req.params.id)};
    let result = await collection.findOne(query);

    if(!result) res.send("Not found").status(404); //HTTP not found
    else res.send(result).status(200); //HTTP OK
});

//Creating a new record.
router.post("/", async (req, res)=>{
    const db = await connectDB();
    try{
        //have document with all data for new record
        let newDocument = {
            name: req.body.name,
            desc: req.body.desc,
            time: req.body.time,
            location: req.body.location,
            collaborator: req.body.collaborator,
        };
        //get collection information, then insert one, and send.
        let collection = await db.collection("records");
        let result = await collection.insertOne(newDocument);
        res.send(result).status(202); //HTTP Accepted
    } catch(err){
        console.error(err);
        res.status(500).send("Error adding record"); //if error, send http 500.
    }
});


//Updating record via id
router.patch("/:id", async (req, res) =>{
    const db = await connectDB();
    try{
        const query = {_id: new ObjectId(req.params.id)};
        const updates = {
            $set: {
                name: req.body.name,
                desc: req.body.desc,
                time: req.body.time,
                location: req.body.location,
                collaborator: req.body.collaborator,
            }
        };
        //get collection information, then insert one, and send.
        let collection = await db.collection("records");
        let result = await collection.updateOne(query, updates);
        res.send(result).status(200); //HTTP OK

    } catch(err){
        console.error(err);
        res.status(500).send("Error updating record"); //if error, send http 500.
    }
});


//Deleting record via id
router.delete("/:id", async (req, res) =>{
    const db = await connectDB();
    try{

        const query = {_id: new ObjectId(req.params.id)};

        const collection = await db.collection("records");
        let result = await collection.deleteOne(query);
        res.send(result).status(200); //HTTP OK
    } catch(err){
        console.error(err);
        res.status(500).send("Error deleting record"); //if error, send http 500
    }
});
export default router;