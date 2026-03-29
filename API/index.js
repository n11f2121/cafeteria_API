const express = require('express')
const app = express()

const port = 3000




app.listen(port, () => console.log(`Example app listening on port ${port}!`))


/*

--create database cafeteria


--drop table pro_productos;
create table pro_productos (
id int identity(1,1) primary key 
,stg_nombre varchar(50) not null
,dec_precio decimal(10,2) not null
,int_stock int not null
,bol_activo bit not null
);

insert into pro_productos(stg_nombre,dec_precio,int_stock,bol_activo)
values ('cafe1',10.99,32,1),
('cafe2',10.99,32,1),
('cafe3',10.99,32,1),
('cafe4',10.99,32,1),
('cafe5',10.99,32,1)
*/