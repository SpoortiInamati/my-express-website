
var mysql = require('mysql2');

var con = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "insurancepolicy"
});

con.connect(function(err) {

  if (err) throw err;

  console.log("Connected");

  var sql1 = `
  INSERT INTO users(username,password,role)
  VALUES
  ('agent','agent123','agent'),
  ('customer','cust123','customer')
  `;

  con.query(sql1, function(err) {
    if (err) throw err;
    console.log("Users inserted");
  });

  var sql2 = `
  INSERT INTO policies(policyname,premium,coverage)
  VALUES
  ('Health Insurance','5000','Medical Coverage'),
  ('Life Insurance','8000','Life Protection'),
  ('Vehicle Insurance','3000','Accident Coverage')
  `;

  con.query(sql2, function(err) {
    if (err) throw err;
    console.log("Policies inserted");
  });

});