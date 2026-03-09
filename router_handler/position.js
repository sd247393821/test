const db = require('../db/index');
const crypto = require("crypto");
// console.log(crypto.randomUUID());


// 获取岗位信息
exports.getPosition = async (req, res) => {
    if (!req.query.page || !req.query.pagesize) {
        return res.cc('参数不完整')
    }
    const sql = 'SELECT position_id,position_name,position_desc FROM ev_position WHERE position_status = 1 LIMIT ? OFFSET ?;';
    const pageIndex = (req.query.page - 1) * req.query.pagesize;
    const [rows] = await db.query(sql, [+req.query.pagesize, pageIndex]);
    const [total] = await db.query('SELECT COUNT(*) FROM ev_position WHERE position_status = 1;')
    data = {
        rows,
        total: total[0]['COUNT(*)']
    }
    res.success(data, '获取岗位信息成功')
}

// 获取单个岗位信息
exports.getDetailPosition = async (req, res) => {
    const sql = 'SELECT * FROM ev_position WHERE position_id = ? AND position_status = 1;'
    const [rows] = await db.query(sql, [+req.params.id]);
    res.success(rows, '获取岗位信息成功')
}

// 删除岗位
exports.deletePosition = async (req, res) => {
    const sql = 'UPDATE ev_position SET `position_status` = 0 WHERE position_id = ?;'
    const [rows] = await db.query(sql, [+req.params.id]);
    res.success([{ id: req.params.id }], '删除岗位成功')
}

// 修改岗位
exports.updatePosition = async (req, res) => {
    if (!req.body.position_name) {
        return res.error('参数不完整')
    }
    const sql = 'UPDATE ev_position SET `position_name` = ?, `position_desc` = ? WHERE position_id = ?;'
    await db.query(sql, [req.body.position_name, req.body.position_desc, +req.params.id]);
    res.success([{ id: req.params.id }], '修改岗位成功')
}

// 新增岗位
exports.addPosition = async (req, res) => {
    if (!req.body.position_name) {
        return res.error('参数不完整')
    }
    const sql = 'INSERT INTO ev_position(`position_name`, `position_desc`) VALUES (?,?);'
    const [rows] = await db.query(sql, [req.body.position_name, req.body.position_desc]);
    res.success(rows, '添加岗位成功')
}