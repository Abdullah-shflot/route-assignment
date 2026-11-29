-- Part 1: Musicana mapping.
CREATE DATABASE IF NOT EXISTS musicana_db;
USE musicana_db;
CREATE TABLE IF NOT EXISTS Musician (
    musicianId INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    street VARCHAR(150), city VARCHAR(100), phone VARCHAR(25)
);
CREATE TABLE IF NOT EXISTS Instrument (
    instrumentName VARCHAR(100) PRIMARY KEY,
    musicalKey VARCHAR(20)
);
CREATE TABLE IF NOT EXISTS Album (
    albumId INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(150) NOT NULL UNIQUE,
    copyrightDate DATE,
    producerId INT NOT NULL,
    FOREIGN KEY (producerId) REFERENCES Musician(musicianId)
);
CREATE TABLE IF NOT EXISTS Song (
    title VARCHAR(150) PRIMARY KEY,
    author VARCHAR(100), albumId INT,
    FOREIGN KEY (albumId) REFERENCES Album(albumId)
);
CREATE TABLE IF NOT EXISTS MusicianInstrument (
    musicianId INT, instrumentName VARCHAR(100),
    PRIMARY KEY (musicianId, instrumentName),
    FOREIGN KEY (musicianId) REFERENCES Musician(musicianId),
    FOREIGN KEY (instrumentName) REFERENCES Instrument(instrumentName)
);
CREATE TABLE IF NOT EXISTS SongMusician (
    songTitle VARCHAR(150), musicianId INT,
    PRIMARY KEY (songTitle, musicianId),
    FOREIGN KEY (songTitle) REFERENCES Song(title),
    FOREIGN KEY (musicianId) REFERENCES Musician(musicianId)
);
-- Save a song with its performers and an album with its songs in one transaction.
-- Foreign keys alone do not enforce the minimum number of related child rows.

-- Part 2: Mapping of the supplied User / Product ERD.
CREATE DATABASE IF NOT EXISTS assignment4_mapping;
USE assignment4_mapping;
CREATE TABLE IF NOT EXISTS Users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    firstName VARCHAR(100), lastName VARCHAR(100),
    email VARCHAR(150) NOT NULL UNIQUE,
    role VARCHAR(30), password VARCHAR(255)
);
CREATE TABLE IF NOT EXISTS Products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(150), stock INT, price DECIMAL(10,2),
    isDeleted BOOLEAN DEFAULT FALSE,
    userId INT,
    FOREIGN KEY (userId) REFERENCES Users(id)
);
CREATE TABLE IF NOT EXISTS UserPhones (
    userId INT, phone VARCHAR(25),
    PRIMARY KEY (userId, phone),
    FOREIGN KEY (userId) REFERENCES Users(id)
);
