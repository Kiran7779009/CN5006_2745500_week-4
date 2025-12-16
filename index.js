// Import required modules
const express = require("express");
const fs = require("fs");
const bodyParser = require("body-parser");
const app = express();

// Middleware to parse form data
app.use(bodyParser.urlencoded({ extended: true }));

// Exercise 1: Basic route
app.get('/', function(req, res){
    res.send("Hello, it is my first Express application");
});

// Exercise 2: Additional routes
app.get('/about', function(req, res){
    res.send("This is basic express application");
});

app.get('/users/:userId/books/:bookId', function(req, res){
    res.send(req.params);
});
app.get('/about',function(req,res)
{ res.send("This is basic express application ")
})
app.get('/users/:userId/books/:bookId', function (req, res) { res.send(req.params)
})

// Exercise 3: Read JSON file
app.get('/GetStudents', function(req, res){
    fs.readFile(__dirname + "/Student.json", 'utf8', function(err, data){
        if(err) return res.status(500).send(err);
        res.json({
            status: true,
            Status_Code: 200,
            studentdata: JSON.parse(data)
        });
    });
});

// Search JSON by ID
app.get('/GetStudentid/:id', (req, res) => {
    fs.readFile(__dirname + "/Student.json", 'utf8', function(err, data){
        if(err) return res.status(500).send(err);
        let students = JSON.parse(data);
        let student = students["Student" + req.params.id];
        if(student){
            res.json(student);
        } else {
            res.json({ status: false, message: "Student not found" });
        }
    });
});

// Serve HTML form
app.get('/studentinfo', function(req, res){
    res.sendFile('StudentInfo.html', { root: __dirname });
});

// Handle POST form submission
app.post('/submit-data', function(req, res){
    let name = req.body.firstName + ' ' + req.body.lastName;
    let age = req.body.myAge + ' Gender: ' + req.body.gender;
    let Qual = ' Qualification: ' + req.body.Qual;
    res.send({
        status: true,
        message: 'Form Details',
        data: { name: name, age: age, Qualification: Qual }
    });
});

// Start server
app.listen(5000, function(){
    console.log("Server is running on port 5000");
});
