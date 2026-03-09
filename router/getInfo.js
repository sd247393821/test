const express = require('express');
const router = express.Router();
const getInfo = require('../router_handler/getInfo');

// 用户信息
// 获取用户信息
router.get('/userInfo', getInfo.getUserInfo)

module.exports = router;