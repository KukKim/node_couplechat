const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const dbconfig = require("./dbconfig");
const connection = mysql.createConnection(dbconfig);
const app = express();
const port = 3000;

// // create application/json parser
// const jsonParser = bodyParser.json();

// // create application/x-www-form-urlencoded parser
// const urlencodedParser = bodyParser.urlencoded();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send(true);
  // connection.query("SELECT * from couplechat_user", (error, rows) => {
  //   if (error) throw error;
  //   console.log("User info is: ", rows);
  //   res.send(rows);
  // });
});

app.post("/user/login/", (req, res) => {
  const { id, pwd } = req.body;
  connection.query(
    `SELECT * FROM couplechat_user WHERE id="${id}"`,
    (error, rows) => {
      if (error) {
        return res.status(400).json({ ok: false, message: "Email not found" });
      }
      const userInfo = rows[0];
      if (userInfo?.pwd == pwd) {
        return res.status(200).json({ ok: true, message: "Success", userInfo });
      } else {
        return res
          .status(400)
          .json({ ok: false, message: "Password different" });
      }
    }
  );
});

app.post("/user/create/", (req, res) => {
  const { id, pwd } = req.body;
  connection.query(
    `INSERT INTO couplechat_user ( id, pwd ) VALUES ( "${id}" , "${pwd}")`,
    (error, rows) => {
      if (error) {
        return res.status(400).json({ ok: false, message: "Email duplicated" });
      }
      return res.status(200).json({ ok: true, message: "Success" });
    }
  );
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
