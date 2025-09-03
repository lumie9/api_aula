import express from "express"

const app = express();
app.use(express.json());

app.get("/hello", (req, res) => {
    res.send("busca todos");
});

app.get("/hello/:id", (req, res) => {
    console.log(req.params.id);
    res.send("busca so um");
});

app.post("/hello", (req, res) => {
    console.log(req.body);
    res.send("criou-se");
});

app.listen(3000, () => {
    console.log("Listening na porta 3000");
});
