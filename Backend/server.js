const express = require("express");
const cors = require("cors");
const db = require("./db/pool");

const app = express();

app.use(cors());
app.use(express.json());

/* GET ALL ROOMS */

app.get("/rooms", (req, res) => {

    const sql = "SELECT * FROM rooms";

    db.query(sql, (err, result) => {

        if(err){
            return res.json({
                message: "Error Fetching Rooms"
            });
        }

        res.json(result);
    });
});

/* ADD ROOM */

app.post("/rooms", (req, res) => {

    const {location, rent, roomType, status} = req.body;

    const sql =
    "INSERT INTO rooms(location,type,rent,status) VALUES(?,?,?,?)";

    db.query(
        sql,
        [location, roomType, rent, status],
        (err, result) => {

            if(err){
                return res.json({
                    message: "Error Adding Room"
                });
            }

            res.json({
                message: "Room Added Successfully"
            });
        }
    );
});

/* UPDATE LOCATION */

app.put("/rooms/:id", (req, res) => {

    const roomId = req.params.id;

    const {location} = req.body;

    const sql =
    "UPDATE rooms SET location=? WHERE id=?";

    db.query(
        sql,
        [location, roomId],
        (err, result) => {

            if(err){
                return res.json({
                    message: "Error Updating Location"
                });
            }

            res.json({
                message: "Location Updated Successfully"
            });
        }
    );
});

app.listen(4000, () => {
    console.log("Server Running On Port 4000");
});
