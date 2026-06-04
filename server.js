const http = require('http');
const fs = require('fs');
const mysql = require('mysql2');

const con = mysql.createConnection({
  host:'localhost',
  user:'root',
  password:'',
  database:'insurancepolicy'
});

con.connect(function(err){
  if(err) throw err;
  console.log('Database connected');
});

http.createServer(function(req,res){

  const q = new URL(req.url,'http://localhost:8080');

  if(q.pathname==='/login')
  {
    const username=q.searchParams.get('username');
    const password=q.searchParams.get('password');
    const role=q.searchParams.get('role');

    con.query(
      'SELECT * FROM users WHERE username=? AND password=? AND role=?',
      [username,password,role],
      function(err,result){

        if(err) throw err;

        if(result.length>0)
        {

          if(role==='agent')
          {

            res.writeHead(200,{'Content-Type':'text/html'});

            res.end(`

<!DOCTYPE html>
<html>
<head>
<title>Agent Dashboard</title>
</head>

<body style="
margin:0;
font-family:Arial;
background:#eef4f8">

<div style="
background:#1d3557;
color:white;
padding:20px;
font-size:30px;
text-align:center">

Agent Dashboard

</div>

<div style="
display:grid;
grid-template-columns:1fr 1fr;
gap:25px;
padding:30px">

<div style="
background:white;
padding:25px;
border-radius:15px">

<h2>Add Policy</h2>

<form action="/addpolicy">

<input name="policyname"
placeholder="Policy Name"
style="width:100%;padding:12px;margin:10px 0">

<input name="premium"
placeholder="Premium"
style="width:100%;padding:12px;margin:10px 0">

<input name="coverage"
placeholder="Coverage"
style="width:100%;padding:12px;margin:10px 0">

<button style="
width:100%;
padding:12px;
background:#457b9d;
color:white;
border:none;
border-radius:8px">

Add Policy

</button>

</form>

</div>

<div style="
background:white;
padding:25px;
border-radius:15px">

<h2>Update Policy</h2>

<form action="/updatepolicy">

<input name="policyname"
placeholder="Policy Name"
style="width:100%;padding:12px;margin:10px 0">

<input name="premium"
placeholder="New Premium"
style="width:100%;padding:12px;margin:10px 0">

<input name="coverage"
placeholder="New Coverage"
style="width:100%;padding:12px;margin:10px 0">

<button style="
width:100%;
padding:12px;
background:#2a9d8f;
color:white;
border:none;
border-radius:8px">

Update Policy

</button>

</form>

</div>

<div style="
background:white;
padding:25px;
border-radius:15px">

<h2>Manage Claims</h2>

<form action="/claim">

<input name="customer"
placeholder="Customer Name"
style="width:100%;padding:12px;margin:10px 0">

<input name="policyname"
placeholder="Policy Name"
style="width:100%;padding:12px;margin:10px 0">

<input name="status"
placeholder="Approved / Pending / Rejected"
style="width:100%;padding:12px;margin:10px 0">

<button style="
width:100%;
padding:12px;
background:#e76f51;
color:white;
border:none;
border-radius:8px">

Update Claim

</button>

</form>

</div>

<div style="
background:white;
padding:25px;
border-radius:15px">

<h2>Payment Records</h2>

<form action="/payment">

<input name="customer"
placeholder="Customer Name"
style="width:100%;padding:12px;margin:10px 0">

<input name="amount"
placeholder="Amount"
style="width:100%;padding:12px;margin:10px 0">

<input name="status"
placeholder="Paid / Pending"
style="width:100%;padding:12px;margin:10px 0">

<button style="
width:100%;
padding:12px;
background:#264653;
color:white;
border:none;
border-radius:8px">

Save Payment

</button>

</form>

</div>

</div>

</body>
</html>

`);

          }

          else
          {

            con.query(
              'SELECT * FROM policies',
              function(err,rows){

                if(err) throw err;

                let html=`

<!DOCTYPE html>
<html>
<head>
<title>Customer Dashboard</title>
</head>

<body style="
margin:0;
font-family:Arial;
background:#f8fafc">

<div style="
background:#2a9d8f;
color:white;
padding:20px;
font-size:30px;
text-align:center">

Customer Dashboard

</div>

<div style="padding:30px">

<h2>Available Policies</h2>

<table style="
width:100%;
border-collapse:collapse;
background:white">

<tr style="
background:#457b9d;
color:white">

<th style="padding:12px">Policy</th>
<th style="padding:12px">Premium</th>
<th style="padding:12px">Coverage</th>

</tr>
`;

for(let i=0;i<rows.length;i++)
{
html+=`
<tr>
<td style="padding:12px">${rows[i].policyname}</td>
<td style="padding:12px">${rows[i].premium}</td>
<td style="padding:12px">${rows[i].coverage}</td>
</tr>
`;
}

html+=`

</table>

<div style="
margin-top:30px;
background:white;
padding:25px;
border-radius:15px">

<h2>Apply Policy</h2>

<form action="/claim">

<input name="customer"
placeholder="Customer Name"
style="width:100%;padding:12px;margin:10px 0">

<input name="policyname"
placeholder="Policy Name"
style="width:100%;padding:12px;margin:10px 0">

<input type="hidden"
name="status"
value="Pending">

<button style="
width:100%;
padding:12px;
background:#2a9d8f;
color:white;
border:none;
border-radius:8px">

Apply Policy

</button>

</form>

<h2>View Claim Status</h2>

<form action="/status">

<input name="customer"
placeholder="Customer Name"
style="width:100%;padding:12px;margin:10px 0">

<button style="
width:100%;
padding:12px;
background:#457b9d;
color:white;
border:none;
border-radius:8px">

View Status

</button>

</form>

</div>

</div>

</body>
</html>
`;

                res.end(html);

              }
            );
          }
        }

        else
        {
          res.end(`
          <script>
          alert("Invalid Login");
          window.location='/';
          </script>
          `);
        }

      }
    );
  }

  else if(q.pathname==='/addpolicy')
  {
    con.query(
      'INSERT INTO policies(policyname,premium,coverage) VALUES(?,?,?)',
      [
        q.searchParams.get('policyname'),
        q.searchParams.get('premium'),
        q.searchParams.get('coverage')
      ],
      function(err){

        if(err) throw err;

        res.end(`
        <script>
        alert("Policy Added Successfully");
        window.history.back();
        </script>
        `);

      }
    );
  }

  else if(q.pathname==='/updatepolicy')
  {
    con.query(
      'UPDATE policies SET premium=?,coverage=? WHERE policyname=?',
      [
        q.searchParams.get('premium'),
        q.searchParams.get('coverage'),
        q.searchParams.get('policyname')
      ],
      function(err){

        if(err) throw err;

        res.end(`
        <script>
        alert("Policy Updated Successfully");
        window.history.back();
        </script>
        `);

      }
    );
  }

  else if(q.pathname==='/claim')
  {
    con.query(
      'INSERT INTO claims(customer,policyname,status) VALUES(?,?,?)',
      [
        q.searchParams.get('customer'),
        q.searchParams.get('policyname'),
        q.searchParams.get('status')
      ],
      function(err){

        if(err) throw err;

        res.end(`
        <script>
        alert("Request Submitted Successfully");
        window.history.back();
        </script>
        `);

      }
    );
  }

  else if(q.pathname==='/payment')
  {
    con.query(
      'INSERT INTO payments(customer,amount,status) VALUES(?,?,?)',
      [
        q.searchParams.get('customer'),
        q.searchParams.get('amount'),
        q.searchParams.get('status')
      ],
      function(err){

        if(err) throw err;

        res.end(`
        <script>
        alert("Payment Recorded Successfully");
        window.history.back();
        </script>
        `);

      }
    );
  }

  else if(q.pathname==='/status')
  {
    con.query(
      'SELECT * FROM claims WHERE customer=?',
      [q.searchParams.get('customer')],
      function(err,result){

        if(err) throw err;

        let html='<h1 style="font-family:Arial;text-align:center;margin-top:40px">Claim Status</h1>';

        for(let i=0;i<result.length;i++)
        {
          html+=`
          <p style="
          text-align:center;
          font-size:22px">
          ${result[i].policyname} - ${result[i].status}
          </p>
          `;
        }

        res.end(html);

      }
    );
  }

  else
  {
    fs.readFile('login.html',function(err,data){

      if(err)
      {
        res.end('login.html not found');
        return;
      }

      res.writeHead(
        200,
        {'Content-Type':'text/html'}
      );

      res.end(data);

    });
  }

}).listen(8080);

console.log('Server running at http://localhost:8080');