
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

  var users = `
  CREATE TABLE users(
    username varchar(50),
    password varchar(50),
    role varchar(20)
  )`;

  con.query(users, function(err) {
    if (err) throw err;
    console.log("Users table created");
  });

  var policies = `
  CREATE TABLE policies(
    policyid int AUTO_INCREMENT PRIMARY KEY,
    policyname varchar(100),
    premium varchar(50),
    coverage varchar(100)
  )`;

  con.query(policies, function(err) {
    if (err) throw err;
    console.log("Policies table created");
  });

  var claims = `
  CREATE TABLE claims(
    claimid int AUTO_INCREMENT PRIMARY KEY,
    customer varchar(50),
    policyname varchar(100),
    status varchar(50)
  )`;

  con.query(claims, function(err) {
    if (err) throw err;
    console.log("Claims table created");
  });

  var payments = `
  CREATE TABLE payments(
    paymentid int AUTO_INCREMENT PRIMARY KEY,
    customer varchar(50),
    amount varchar(50),
    date varchar(50)
  )`;

  con.query(payments, function(err) {
    if (err) throw err;
    console.log("Payments table created");
  });

});