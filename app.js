const express = require("express");
const courseRouter = require("./routes/courseRouter");

const app = express();

// Built-in middleware to parse incoming JSON bodies
app.use(express.json());

// Health check route
app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
});

app.get("/", (req, res) => {
    res.json({ message: "Course API is running" });
});

// Mount the courses router
app.use("/courses", courseRouter);

// 404 fallback for unknown routes
app.use((req, res) => {
    res.status(404).send("Page not found");
});

module.exports = app;
