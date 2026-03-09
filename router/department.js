const express = require('express');
const router = express.Router();
const department = require('../router_handler/department');

// 获取部门信息
router.get('/getDepartment', department.getDepartment)

router.get('/getSimpleDepartment/:id', department.getSimpleDepartment)
// 删除部门信息
router.delete('/delDepartment/:id', department.deleteDepartment)
// 添加部门信息
router.post('/addDepartment', department.addDepartment)
// 修改部门
router.put('/updateDepartment/:id', department.updateDepartment)


router.get('/department', department.getDepartment)
router.get('/getDepartment/:id', department.getSimpleDepartment)

module.exports = router;