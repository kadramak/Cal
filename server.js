const express = require('express');
const bodyParser = require('body-parser');
const app = express();

app.use(bodyParser.json());
app.use(express.static(__dirname));

app.post('/api/calculate', (req, res) => {
    try {
        let expression = req.body.expression;
        let result = eval(expression);
        res.json({ result: result });
    } catch (error) {
        res.json({ result: "Error" });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log("Server running on http://localhost:" + PORT);
});
