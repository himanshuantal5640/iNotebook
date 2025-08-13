const express = require('express');
const router = express.Router();
router.get('/', (req, res) => {
    const obj = {
        a: "Himanshu",
        number: 34
    };
    res.json(obj);
});

module.exports = router;