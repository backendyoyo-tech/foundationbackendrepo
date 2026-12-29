const express = require("express");
const cors = require("cors");

const { db } = require("./config/db");
const service = require("./service.mjs");
const contactRoutes = require("./routes/contact.routes");
const authRoutes = require("./routes/auth.routes");
const app = express();

app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("API running 🚀");
});

// DB test route
app.get("/users", async (req, res) => {
  const users = await db.client.orm.public.User.all();
  res.json(users);
});

//contact api call 
app.use("/api/contact", contactRoutes);

//sigup/login
app.use("/api/auth", authRoutes);


const port = service.default.port();

// ✅ DB connection check + start server
async function startServer() {
  try {
    await db.client.execute(db.client.raw.sql`SELECT 1`.affectedCount().build());
    console.log("✅ Database connected successfully");

    app.listen(port, "0.0.0.0", () => {
      console.log(`🚀 Server running on port ${port}`);
    });
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
    process.exit(1);
  }
}

startServer();
