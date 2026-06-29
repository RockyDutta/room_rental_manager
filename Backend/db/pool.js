const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "manager",
    database: "room_rental"
});

db.connect((err) => {
    if(err){
        console.log("Database Connection Error");
    }
    else{
        console.log("MySQL Connected");
    }
});

module.exports = db;