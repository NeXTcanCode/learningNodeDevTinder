const { MongoClient } = require("mongodb");

const URI =
  "mongodb+srv://sinhavikas234:Abhivikas8447350788@cluster0.ylyzwnh.mongodb.net/";

const url = URI;
const client = new MongoClient(url);

const dbName = "LearnIng_Node";

async function main() {
  // Use connect method to connect to the server
  await client.connect();
  console.log("Connected successfully to server");
  const db = client.db(dbName);
  const collection = db.collection("sample_data_Node");

  // the following code examples can be pasted here...

  // dummy_data

  // read the documents
  const findResult = await collection.find({}).toArray();
  console.log("Found documents =>", findResult);

  //update data

  const updateResult = await collection.updateOne(
    { firstName: "shiwam" },
    {
      $set: {
        lastName: "kumar",
        contact_info: "5555555555",
        email: "shiwam@example.com", // Adding new field
      },
    }
  );
  console.log("Updated documents =>", updateResult);

  const deleteResult = await collection.deleteOne({ firstName: "shiwam" });
  console.log("Deleted documents =>", deleteResult);

  return "done.";
}
main()
  .then(console.log)
  .catch(console.error)
  .finally(() => client.close());
