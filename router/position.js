const express = require('express');
const router = express.Router();
const position = require('../router_handler/position');

// 获取职位信息
router.get('/position', position.getPosition)
// 获取单个职位信息
router.get('/position/:id', position.getDetailPosition)
// 添加职位信息
router.post('/position', position.addPosition)
// 删除职位信息
router.delete('/position/:id', position.deletePosition)
// 修改职位信息
router.put('/position/:id', position.updatePosition)


module.exports = router;