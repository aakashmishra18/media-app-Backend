// const mysql = require("mysql2");

// const db = mysql.createPool({
//     host: process.env.DB_HOST,
//     user: process.env.DB_USER,
//     password: process.env.DB_PASSWORD,
//     database: process.env.DB_NAME
// });

// module.exports = db.promise();

const mysql = require("mysql2");

const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.getConnection((err, connection) => {

    if (err) {

        console.error(
            "Database Connection Failed"
        );

        console.error(err);

        return;
    }

    console.log(
        "MySQL Connected Successfully"
    );

    connection.release();
});

module.exports = db.promise();