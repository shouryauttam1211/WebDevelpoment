const { MongoClient } = require("mongodb");

// Connection URL
const url =
  "mongodb+srv://coderarmy:shouryauttam1211@coderarmy.z7fkjpf.mongodb.net/?retryWrites=true&w=majority&appName=coderarmy";

const client = new MongoClient(url);

// Database Name
const dbName = "data";

async function main() {
  try {
    await client.connect();
    console.log("✅ Connected successfully to server");

    const db = client.db(dbName);
    const collection = db.collection("user");

    console.log("Database:", db.databaseName);
    console.log("Collection:", collection.collectionName);

    const findResult = await collection.find({}).toArray();
    console.log('Found documents =>', findResult);

    return "Done";
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

main();