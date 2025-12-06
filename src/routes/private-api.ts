import express from "express";
import customerRouter from "./customer-routes";
import restaurantRouter from "./restaurant-routes";
import orderRouter from "./order-routes";

export const privateApi = express.Router();

privateApi.use("/customers", customerRouter);
privateApi.use("/restaurants", restaurantRouter);
privateApi.use("/orders", orderRouter);