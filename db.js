const mysql = require('mysql2');

const connection = mysql.createConnection({
    host:'localhost',
    port: 3306,
    user:'root',
    password: '2491',
    database: 'bookdb'
});

connection.connect(err=>{
    if(err){
        console.log("Error in connection.",err);
        return;
    }else{
        console.log('✅ Connected to MySQL database server.');
    }

});

module.exports = connection;

