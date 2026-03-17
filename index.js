const express=require('express');
const cors=require('cors');
const app=express();
require('dotenv').config();
const { MongoClient, ServerApiVersion } = require('mongodb');

const uri = `mongodb+srv://${process.env.db_user}:${process.env.db_pass}@cluster0.8rwk9pl.mongodb.net/?appName=Cluster0`;
//middle ware
app.use(cors());
app.use(express.json());

const port =process.env.PORT || 3000;

app.get('/',(req,res)=>{

    res.send('<h1>hello world');
    console.log('server is run');
})
// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
    try{

await client.connect();
//send a ping
await client.db('admin').command({ping:1});
  console.log("Pinged your deployment. You successfully connected to MongoDB!");
    }

    finally
    {

    }

}
run().catch(console.dir);
       

app.listen(port,()=>{

    console.log(`server is tunning on port ${port}`)
})