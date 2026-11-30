//create->post| Read->get| Update->put| Delete->delete

//BloodBank
//n1lNAPFwwZVDwMdt

const express = require('express');
const mongodb = require('mongodb');  
const cors = require('cors');
const { MongoClient, ServerApiVersion } = require('mongodb');
const app = express();
const PORT = process.env.PORT || 5005;
require('dotenv').config();

//middleware
app.use(express.json());
app.use(cors());

const uri = `mongodb+srv://${process.env.DB_Name}:${process.env.DB_PASS}@cluster0.7hhptyu.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();


    //usersRelated APIs

    const userCollection= client.db("BloodBank").collection("users");

    //Create a user and save to databse
    app.post('/users',async(req,res)=>{
        const user=req.body;
        console.log(user);
        const result=await userCollection.insertOne(user);
        res.send(result);
    })
    //Get all users and display in UI
    app.get('/users',async(req,res)=>{
      const cursor= userCollection.find();
      const result=await cursor.toArray();
      res.send(result);
    })


    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.log);


app.get('/',(req, res)=>{
    res.send('Welcome to Blood Finder Server'); 
});
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});
