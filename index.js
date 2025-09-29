const express = require("express");
const mysql = require("mysql2");
const dbconfig = require("./dbconfig");
const connection = mysql.createConnection(dbconfig);
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  connection.query("SELECT * from user", (error, rows) => {
    if (error) throw error;
    console.log("User info is: ", rows);
    res.send(rows);
  });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
