USE restaurante_db;
INSERT INTO roles (nombre) VALUES ('cliente'),('administrador'),('empleado');
INSERT INTO categorias (nombre,descripcion) VALUES
('Entradas','Aperitivos'),('Hamburguesas','Hamburguesas artesanales'),
('Pizzas','Pizzas de la casa'),('Bebidas','Bebidas frías y calientes'),('Postres','Postres especiales');
INSERT INTO productos (categoria_id,nombre,descripcion,precio,destacado) VALUES
(2,'Hamburguesa clásica','Carne, queso, lechuga y tomate',18000,TRUE),
(3,'Pizza hawaiana','Jamón, piña y queso',32000,TRUE),
(4,'Limonada natural','Preparada con limón fresco',6000,FALSE),
(5,'Brownie especial','Brownie con helado',12000,TRUE);
INSERT INTO mesas (numero,capacidad) VALUES (1,2),(2,2),(3,4),(4,4),(5,6),(6,8);
INSERT INTO restaurante (nombre,descripcion,telefono,direccion) VALUES
('Sabor & Tradición','Una experiencia gastronómica especial','3000000000','Dirección del restaurante');
INSERT INTO horarios (dia_semana,apertura,cierre,cerrado) VALUES
(1,'10:00:00','22:00:00',FALSE),(2,'10:00:00','22:00:00',FALSE),
(3,'10:00:00','22:00:00',FALSE),(4,'10:00:00','22:00:00',FALSE),
(5,'10:00:00','23:00:00',FALSE),(6,'10:00:00','23:00:00',FALSE),
(7,'10:00:00','21:00:00',FALSE);
