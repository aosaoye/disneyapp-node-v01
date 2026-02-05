
import express from "express"
import cors from "cors"
import characterRoutes from "./interfaces/http/routes/character.route.ts";

const app = express()

app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}))
app.use(express.json())

// Añade esta línea para manejar la ruta raíz
app.get("/", (req, res) => {
  res.send("¡Hola desde la raíz de mi API!");
});

app.use("/api/movie", characterRoutes)

export default app
