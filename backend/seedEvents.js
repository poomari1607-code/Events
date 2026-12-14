require("dotenv").config();
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");
const Event = require("./models/Event");

const sampleEvents = [
  {
    title: "Tech Conference 2026",
    date: "December 20, 2026",
    location: "Chennai",
    category: "Technology",
    description: "Explore the latest technology trends."
  },
  {
    title: "Music Festival",
    date: "December 25, 2026",
    location: "Coimbatore",
    category: "Music",
    description: "Enjoy live music and entertainment."
  },
  {
    title: "College Hackathon",
    date: "December 28, 2026",
    location: "Tirunelveli",
    category: "Education",
    description: "Showcase your coding skills."
  }
];

async function seedEvents() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await Event.deleteMany({});
    await Event.insertMany(sampleEvents);

    console.log("Sample events added successfully!");
  } catch (error) {
    console.error(error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedEvents();