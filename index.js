const express=require('express');
const cors=require('cors');
const app=express();
require('dotenv').config();
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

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



  const databasecollection=client.db('coffeedatabase').collection('coffee');
  try{


app.get('/coffies',async(req,res)=>{
    const result=await databasecollection.find().toArray();
    res.send(result)
})

app.get('/specifiedcoffies/:id',async(req,res)=>{
try{
  const id=req.params.id;
    const query= {_id : new ObjectId(id)};
    const result= await databasecollection.findOne(query);
    if(!result)
    {
      return res.status(404).send({ message: "Coffee not found" });
    }
    res.send(result)
}

catch(e)
{
    res.status(404).send(e.message)
}
  

})

app.post('/addcoffees',async(req,res)=>{

    // const id=req.params.id;
     const data=req.body;
    // // const query={_id : new ObjectId(id)};
    const result= await databasecollection.insertOne(data);
     res.send(result);
console.log('addcoffee work',data)

})


app.delete('/coffies/:id',async(req,res)=>{
    const id=req.params.id;
    console.log(id);
    const query={_id : new ObjectId(id)};
    const result= await databasecollection.deleteOne(query);
    console.log(result)
  res.send({ message: 'Deleted successfully', result });
})

app.put('/update/:id',async(req,res)=>{

const id=req.params.id;
const filter={_id : new ObjectId(id)};
const data=req.body;
const option={upsert :true};
const coffeedoc={
    $set:{
        ...data
    }

}

    const result=await databasecollection.updateOne(filter,coffeedoc,option)
res.send(result)
})


  }

  catch(error){

console.log(error.message)
  }
    }

    finally
    {

    }

}
run().catch(console.dir);
       

app.listen(port,()=>{

    console.log(`server is tunning on port ${port}`)
})