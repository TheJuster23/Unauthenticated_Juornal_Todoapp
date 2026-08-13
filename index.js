const express =  require("express");
const jwt = require("jsonwebtoken");
const {authMiddleware} = require("./middleware");
const app = express();
app.use(express.json());

const notes = [];
const users = [];

app.post("/signup", function (req, res){
    const username = req.body.username;
    const password = req.body.password;
    const userExists = users.find(user => user.username === username);
    if (userExists) {
        res.status(403).json({message: "Username already exists"});
    }
    else{
        users.push({username:username, password:password});
        res.json({message: "User created successfully"});
    }
});

app.post('/signin', function (req, res){
    const username = req.body.username;
    const password = req.body.password;
    const user = users.find(user => user.username === username && user.password === password);
    if(!user){
        res.status(403).json({message: "Invalid username or password"});
    }

    const token = jwt.sign({
        username: username},"thejus123"); 
    res.json({
        token: token
    });
    
})
// notes.push("This is my first note");

app.post("/notes", authMiddleware, function (req, res){
    //authenticated way'
    
    const username = req.username;
    const note ={
        username: username,
        note:req.body.note
    } 
        
    notes.push(note);
    res.json({message: "Note added successfully"});
});

app.get("/notes", authMiddleware, function (req, res){
    
    const username = req.username;
    const userNotes = notes.filter(note => note.username === username);
    res.json({ notes: userNotes });
});

app.get("/", function (req, res){
    res.sendFile("D:\\100xdev\\journal\\frontend\\index.html");
});


app.get("/signin", function (req, res){
    res.sendFile("D:\\100xdev\\journal\\signin.html");
});

app.get("/signup", function (req, res){
    res.sendFile("D:\\100xdev\\journal\\signup.html");
});

app.listen(3000)