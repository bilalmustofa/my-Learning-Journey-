import express from "express";
import mysqlRoutes from "../api/mysql/routes/mysql.routes.js";


export const mainRoute = express.Router();

mainRoute.use("/mysql", mysqlRoutes)