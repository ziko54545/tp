const express = require('express');
const { MongoClient } = require('mongodb')
const app = express()
app.use(express.json());
const client = new MongoClient('mongodb://127.0.0.1:27017')
let db;
client.connect().then(() => {
    db = client.db('db_clients');
    console.log('Connected!');
})
app.get('/clients', async(req, res) => {
  
        const list = await db.collection('clients').find({}).toArray();
        res.status(200).json(list)
   
})
app.get("/clients/:cin", async (req, res) => {
   
        const client = await db.collection("clients").findOne({cin: req.params.cin });

        if (!client) {
            return res.status(404).json({ message: "Client introuvable" });
        }

        res.json(client);
    
    });
app.post('/clients', async(req, res) => {
  
        const client = req.body;
        const result = await db.collection('clients').insertOne(client);
        res.status(201).json({message: "Client ajouté avec succès",result});
   
});
app.delete("/clients/:cin", async (req, res) => {
  
        const result = await db.collection("clients").deleteOne({ cin: req.params.cin });
        if (!result.deletedCount) {
            return res.status(404).json({ message: "Client introuvable" });
        }
        res.json({ message: "Client supprimé avec succès" });
    });
app.listen(3001, () => {
    console.log('Microservice Clients : 3001');
})