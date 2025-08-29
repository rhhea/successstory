const express = require("express");
const cors = require("cors");
const { MongoClient} = require("mongodb");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/save",(req,res)=>
{
    const url = "mongodb+srv://rhheayadav_db_user:NXWTE5GU3kKCwbZf@cluster0.9iryvv6.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
    const client = new MongoClient(url);
    const db = client.db("successdb");
    const coll = db.collection("student");
    const data = {"name":req.body.name,"company":req.body.company,"salary":req.body.salary};
    coll.insertOne(data)
    .then(result => res.send(result))
    .catch(err => res.send(err));
});

app.listen(9000,() => console.log("server started at 9000"));