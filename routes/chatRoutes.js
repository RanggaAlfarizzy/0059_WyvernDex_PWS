const express = require('express');
const router = express.Router();
const { askChatbot } = require('../controller/chatController');

router.post('/', askChatbot);

module.exports = router;