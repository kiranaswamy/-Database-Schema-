const express = require('express');
const app = express();
const mysql = require('mysql2')

const connection = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'Kiran@123',
    database:'testdb'

})

connection.connect((err)=>{
    if(err){
        console.log(err);
        return 
    }
    console.log('Connection has been created')

    const userTable=  `create table User(
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(20),
    email VARCHAR(20)
   )`;
   const busTable=  `create table Bus(
    id INT AUTO_INCREMENT PRIMARY KEY,
    busNumber VARCHAR(20),
    totalSeats INT,
    availableSeats INT
   )`;
   const bookingTable=  `create table Booking(
    id INT AUTO_INCREMENT PRIMARY KEY,
    seatNumber INT
   )`;
   const paymentTable=  `create table Payment(
    id INT AUTO_INCREMENT PRIMARY KEY,
    amountPaid VARCHAR(20),
    paymentStatus VARCHAR(20)
   )`;

   
   connection.execute(userTable,(err)=>{
    if(err){console.log(err);return }
    console.log('User Table is Created')

    connection.execute(busTable,(err)=>{
        if(err){return console.log(err)};
        console.log('Bus Table is Created')

    connection.execute(bookingTable,(err)=>{
         if(err){return console.log(err)};
        console.log('Booking Table is Created')

        connection.execute(paymentTable,(err)=>{
            if(err){return console.log(err)};
        console.log('payment Table is Created')
        })
    })
    })

   })
})

app.get('/',(req,res)=>{
    res.send('Server is connected')
})

app.listen(3000,()=>{
    console.log('server is running')
})