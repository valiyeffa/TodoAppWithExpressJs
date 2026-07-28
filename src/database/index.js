const { MongoClient } = require('mongodb');

const client = new MongoClient('mongodb+srv://fvlyfa04_db_user:231025@firstbackproject.uk5wh8c.mongodb.net/?appName=FirstBackProject')

async function run() {
    try {
        const connection = await client.connect()
        console.log("success");

        const database = connection.db('todo')
        let result = await database.collection("users").insertOne({
            username: "Firuza",
            password: "12345",
            balance: 800,
            age: 21
        })
        console.log(result);

    } catch (error) {
        console.log(error);
    }
}

run()