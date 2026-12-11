CREATE TABLE categories (
    id INT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(40) NOT NULL UNIQUE
);

CREATE TABLE trails (
    id INT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(60) NOT NULL UNIQUE
);

CREATE TABLE tasks (
    id INT IDENTITY(1,1) PRIMARY KEY,
    title NVARCHAR(80) NOT NULL,
    completed BIT NOT NULL DEFAULT 0,
    category_id INT NOT NULL,
    trail_id INT NULL,

    CONSTRAINT FK_tasks_categories
        FOREIGN KEY (category_id)
        REFERENCES categories(id),

    CONSTRAINT FK_tasks_trails
        FOREIGN KEY (trail_id)
        REFERENCES trails(id)
);