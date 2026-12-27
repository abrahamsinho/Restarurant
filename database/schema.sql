CREATE DATABASE IF NOT EXISTS restaurante_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE restaurante_db;

CREATE TABLE roles (
 id INT AUTO_INCREMENT PRIMARY KEY,
 nombre VARCHAR(30) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE usuarios (
 id INT AUTO_INCREMENT PRIMARY KEY,
 rol_id INT NOT NULL,
 nombre VARCHAR(100) NOT NULL,
 email VARCHAR(150) NOT NULL UNIQUE,
 telefono VARCHAR(20),
 password VARCHAR(255) NOT NULL,
 activo BOOLEAN DEFAULT TRUE,
 fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY (rol_id) REFERENCES roles(id)
) ENGINE=InnoDB;

CREATE TABLE categorias (
 id INT AUTO_INCREMENT PRIMARY KEY,
 nombre VARCHAR(100) NOT NULL UNIQUE,
 descripcion TEXT,
 imagen VARCHAR(255),
 activo BOOLEAN DEFAULT TRUE
) ENGINE=InnoDB;

CREATE TABLE productos (
 id INT AUTO_INCREMENT PRIMARY KEY,
 categoria_id INT NOT NULL,
 nombre VARCHAR(150) NOT NULL,
 descripcion TEXT,
 precio DECIMAL(10,2) NOT NULL CHECK (precio >= 0),
 imagen VARCHAR(255),
 disponible BOOLEAN DEFAULT TRUE,
 destacado BOOLEAN DEFAULT FALSE,
 fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY (categoria_id) REFERENCES categorias(id),
 INDEX idx_categoria (categoria_id)
) ENGINE=InnoDB;

CREATE TABLE pedidos (
 id INT AUTO_INCREMENT PRIMARY KEY,
 usuario_id INT NOT NULL,
 tipo ENUM('domicilio','recoger','mesa') NOT NULL,
 total DECIMAL(10,2) NOT NULL CHECK (total >= 0),
 estado ENUM('pendiente','preparando','listo','entregado','cancelado') DEFAULT 'pendiente',
 direccion VARCHAR(255),
 observaciones TEXT,
 fecha_pedido DATETIME DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
 INDEX idx_estado_pedido (estado)
) ENGINE=InnoDB;

CREATE TABLE detalle_pedidos (
 id INT AUTO_INCREMENT PRIMARY KEY,
 pedido_id INT NOT NULL,
 producto_id INT NOT NULL,
 cantidad INT NOT NULL CHECK (cantidad > 0),
 precio_unitario DECIMAL(10,2) NOT NULL CHECK (precio_unitario >= 0),
 FOREIGN KEY (pedido_id) REFERENCES pedidos(id),
 FOREIGN KEY (producto_id) REFERENCES productos(id)
) ENGINE=InnoDB;

CREATE TABLE mesas (
 id INT AUTO_INCREMENT PRIMARY KEY,
 numero INT NOT NULL UNIQUE,
 capacidad INT NOT NULL CHECK (capacidad > 0),
 activa BOOLEAN DEFAULT TRUE
) ENGINE=InnoDB;

CREATE TABLE reservas (
 id INT AUTO_INCREMENT PRIMARY KEY,
 usuario_id INT NOT NULL,
 mesa_id INT NOT NULL,
 fecha DATE NOT NULL,
 hora TIME NOT NULL,
 personas INT NOT NULL CHECK (personas > 0),
 estado ENUM('pendiente','confirmada','cancelada','completada') DEFAULT 'pendiente',
 observaciones TEXT,
 FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
 FOREIGN KEY (mesa_id) REFERENCES mesas(id),
 INDEX idx_reserva (mesa_id, fecha, hora)
) ENGINE=InnoDB;

CREATE TABLE restaurante (
 id INT AUTO_INCREMENT PRIMARY KEY,
 nombre VARCHAR(150) NOT NULL,
 descripcion TEXT,
 telefono VARCHAR(20),
 email VARCHAR(150),
 direccion VARCHAR(255),
 logo VARCHAR(255),
 imagen_portada VARCHAR(255)
) ENGINE=InnoDB;

CREATE TABLE horarios (
 id INT AUTO_INCREMENT PRIMARY KEY,
 dia_semana TINYINT NOT NULL UNIQUE CHECK (dia_semana BETWEEN 1 AND 7),
 apertura TIME,
 cierre TIME,
 cerrado BOOLEAN DEFAULT FALSE
) ENGINE=InnoDB;
