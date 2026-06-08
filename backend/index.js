import express from "express"

const app = express();
const PORT = 8080

app.use(express.json());

app.get('/', (req, res) => {
    console.log(
        "hello world "
    )
    res.send("hello")
})

app.listen(PORT, () => 
    console.log(`app is running on port : http://localhost:${PORT}`)
)