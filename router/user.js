const express = require('express');
const router = express.Router();
const expressJoi = require('@escook/express-joi')
const { reg_login_schema } = require('../schema/user.js')

// 引入用户处理函数模块
const userHandler = require('../router_handler/user');

// 注册新用户接口
// router.post('/register', expressJoi(reg_login_schema), userHandler.regUser)

// 登陆接口
router.post('/login',  userHandler.login)


// 获取用户信息接口


// 导出路由
module.exports = router;