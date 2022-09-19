import express, {Express, Response, Request} from "express";
import dotenv from "dotenv"
import createHttpError from "http-errors";
dotenv.config();

const app:Express = express();
const port = process.env.PORT;

app.get('/', ( req: Request, res: Response ) => {
  res.send('express + Typescript server')
});

app.use( () => {
  throw createHttpError(404, "Route not found")
})

app.listen(port, () => {
  console.log( `${port}: порт дээр сервэр аслаа ...` )
})