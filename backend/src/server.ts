import express from "express"
import app from "./app.ts";

const PORT = process.env.PORT || 3000

app.listen(PORT,  () => {
    console.log(`Servidor 127.0.0.1:${PORT} coriendo en el puerto ${PORT}`)
})