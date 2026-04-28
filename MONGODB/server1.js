const { MongoClient } = require('mongodb');

const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

async function run() {
  try {
    await client.connect();
    console.log("Connected to MongoDB!");

    const db = client.db("mydb");
    const collection = db.collection("student");

    // INSERT ONE
    await collection.insertOne({ name: "abc", address: "ahmedabad", marks: 74 });
    console.log("1 document inserted");

    // INSERT MANY
    await collection.insertMany([
      { name: "abc1", address: "ahmedabad", course: "mca", marks: 77 },
      { name: "abc2", address: "ahmedabad", course: "mca", marks: 50 },
      { name: "abc3", address: "ahmedabad", course: "mca", marks: 75 }
    ]);
    console.log("Many documents inserted");

    // FIND
    const data = await collection
      .find({}, { projection: { _id: 0, name: 1, address: 1 } })
      .toArray();
    console.log("Data:", data);

    // UPDATE
    await collection.updateMany(
      { name: "abc" },
      { $set: { address: "gandhinagar" } }
    );
    console.log("Document updated");

    // DELETE
    await collection.deleteMany({ address: /^g/ });
    console.log("Document(s) deleted");

  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

run();