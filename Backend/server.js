require("dotenv").config();
const app=require("./app");
const dbConnection = require("./config/dbconnection");

const PORT = process.env.PORT_NO || 4000;

const startServer = async () => {
  await dbConnection(); // wait for DB

  app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
  });
};

startServer();
