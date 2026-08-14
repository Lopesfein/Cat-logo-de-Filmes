CREATE DATABASE catalogo_filmes;

USE catalogo_filmes;

CREATE TABLE filmes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    genero VARCHAR(100) NOT NULL,
    ano INT NOT NULL,
    nota DECIMAL(3,1) NOT NULL
);

INSERT INTO filmes (titulo, genero, ano, nota) VALUES
('Interestelar', 'Ficção Científica', 2014, 8.7),
('O Poderoso Chefão', 'Drama', 1972, 9.2),
('Toy Story', 'Animação', 1995, 8.3),
('Matrix', 'Ficção Científica', 1999, 8.7),
('Jurassic Park', 'Aventura', 1993, 8.2);

SELECT * FROM filmes;
