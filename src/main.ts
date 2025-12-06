import express from "express";
import { PORT } from "./utils/env-util";
import { privateApi } from "./routes/private-api"; 
import { errorMiddleware } from "./middlewares/error-middleware";

const app = express();

app.use(express.json());
app.use("/api", privateApi);
app.use(errorMiddleware);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});