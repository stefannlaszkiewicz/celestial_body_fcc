import express from "express";
import cors from "cors";

const app = express();

app.use(cors({ optionsSuccessStatus: 200 }));

app.use(express.static("public"));

app.get("/", (_req, res) => {
  res.sendFile(import.meta.dirname + "/views/index.html");
});

// Do not change code above this line
app.get("/api/:date", (req, res) => {
  try {
  const dateString = (Number(req.params.date)) ? Number(req.params.date) : req.params.date;
  const date = new Date(dateString);
  if (!date.valueOf()) {
    throw new Error("Invalid Date")
  }
  res.status(200).json({
    unix: date.valueOf(),
    utc: date.toUTCString()
  })
} catch (err) {
  res.status(200).json({
    error: "Invalid Date"
  })
}
})

app.get("/api/", (req, res) => {
  const date = new Date()
  res.status(200).json({
    unix: Date.now(),
    utc: date.toUTCString()
  })
})
// Do not change code below this line

const PORT = 8000;
const listener = app.listen(PORT, function () {
  console.log("Your app is listening on port " + listener.address().port);
});
