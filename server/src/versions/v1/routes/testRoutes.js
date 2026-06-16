const express = require('express')

const router = express.Router();

router.get('/', (req, res) => {
    res.status(200).json({
        message: success,
        message: "Currency converter API v1 running",
    })
})
module.exports = router;