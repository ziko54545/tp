const express = require('express');
const { MongoClient } = require('mongodb')
const app = express()
app.use(express.json());
const client = new MongoClient('mongodb://127.0.0.1:27017')
let db;
client.connect().then(() => {
    db = client.db('db_voyages');
    console.log('Connected!');
})
app.get('/voyages', async(req, res) => {
  
        const list = await db.collection('voyages').find({}).toArray();
        res.status(200).json(list)
   
})
app.get("/voyages/:code", async (req, res) => {
   
        const voyage = await db.collection("voyages").findOne({code: req.params.code });

        if (!voyage) {
            return res.status(404).json({ message: "Voyage introuvable" });
        }

        res.json(voyage);
    
    });
app.post('/voyages', async(req, res) => {
  
        const voyage = req.body;
        const result = await db.collection('voyages').insertOne(voyage);
        res.status(201).json({message: "Voyage ajouté avec succès",result});
   
});
app.delete("/voyages/:code", async (req, res) => {
  
        const result = await db.collection("voyages").deleteOne({ code: req.params.code });
        if (!result.deletedCount) {
            return res.status(404).json({ message: "Voyage introuvable" });
        }
        res.json({ message: "Voyage supprimé avec succès" });
    });
app.put("/voyages/:code", async (req, res) => {
  
        const voyage = req.body;
        const result = await db.collection("voyages").updateOne({ code: req.params.code }, { $set: voyage });
        if (!result.modifiedCount) {
            return res.status(404).json({ message: "Voyage introuvable" });
        }
        res.json({ message: "Voyage mis à jour avec succès" });
    });
app.listen(3002, () => {
    console.log('Microservice Voyages : 3002');
})