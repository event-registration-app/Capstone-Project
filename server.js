const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const admin = require("firebase-admin");

const serviceAccount = require("./event-registration-admin-key.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});
const db = admin.firestore();

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.post("/register", async (req, res) => {

    const { name, event } = req.body;

    console.log("Trying to save data...");

    if (!name || !event) {
        return res.json({ message: "Please fill all fields" });
    }

    try {

       
        await db.collection("registrations").add({
            name: name,
            event: event,
            timestamp: new Date()
        });

        console.log("Data saved to Firestore");

        res.json({ message: "Registration Successful" });

    } catch (error) {

        console.log("Error:", error);

        res.json({ message: "Error saving data" });

    }

});

app.listen(3000, () => {
    console.log("Server started on port 3000");
});