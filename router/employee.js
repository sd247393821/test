const express = require('express');
const router = express.Router();
const employee = require('../router_handler/employee');

// 获取员工信息
router.get('/employee/:id?', employee.getEmployee)
// 添加员工信息
router.post('/employee', employee.addEmployee)
// 删除员工信息
router.delete('/employee/:id', employee.deleteEmployee)
// 修改员工信息
router.put('/employee', employee.updateEmployee)

module.exports = router;