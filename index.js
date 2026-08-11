const express =  require("express");
const app = express();
app.use(express.json());

const notes = [];
notes.push("This is my first note");

app.post("/notes", function (req, res){
    const note = req.body.note;
    notes.push(note);
    res.json({message: "Note added successfully"});
});

app.get("/notes", function (req, res){
    res.json({notes: notes});
});

app.get("/", function (req, res){
    res.sendFile("D:\\100xdev\\journal\\frontend\\index.html");
});

app.listen(3000)