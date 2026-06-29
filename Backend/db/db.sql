CREATE DATABASE room_rental;

USE room_rental;

CREATE TABLE rooms(
    id INT PRIMARY KEY AUTO_INCREMENT,
    location VARCHAR(100),
    type VARCHAR(50),
    rent INT,
    status VARCHAR(20)
);