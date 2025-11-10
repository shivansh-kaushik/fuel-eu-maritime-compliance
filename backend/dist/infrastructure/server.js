// Early error handlers to surface module-load errors and promise rejections
process.on('uncaughtException', (err) => {
    console.error('uncaughtException:', err && (err.stack || err));
    // keep default exit code for uncaught exceptions
    process.exit(1);
});
process.on('unhandledRejection', (reason) => {
    console.error('unhandledRejection:', reason);
});
import express from "express";
import dotenv from "dotenv";
dotenv.config();
import routesRouter from "../adapters/inbound/http/routesRouter";
console.log("Starting server...");
const app = express();
app.use(express.json());
app.use("/routes", routesRouter);
const port = process.env.PORT || 4000;
const server = app.listen(port, () => {
    console.log(`API running on port ${port}`);
});
server.on("error", (error) => {
    console.error("Server error:", error);
});
