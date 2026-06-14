const express = require("express");

const app = express();

app.use(express.json());

let calls = [];

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to CallFlowIQ");
});

// Get all calls
app.get("/calls", (req, res) => {
    res.json(calls);
});

// Add a call
app.post("/calls", (req, res) => {

    const newCall = {
    id: Date.now(),
    customer: req.body.customer,
    phone: req.body.phone,
    status: req.body.status,
    timestamp: new Date()
};

    calls.push(newCall);

    res.status(201).json(newCall);
});

// Analytics
app.get("/analytics", (req, res) => {

    const totalCalls = calls.length;

    const connectedCalls = calls.filter(
        call => call.status === "Connected"
    ).length;

    const missedCalls = calls.filter(
        call => call.status === "Missed"
    ).length;

    res.json({
        totalCalls,
        connectedCalls,
        missedCalls
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});