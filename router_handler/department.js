const db = require('../db/index');

// 获取部门信息
exports.getDepartment = async (req, res) => {
    const sql = 'SELECT d.id,d.parent_id,d.dept_name,d.manager_id,e.full_name FROM ev_department d INNER JOIN ev_employee e ON d.`manager_id`=e.`employee_no` WHERE d.`status` = 1;';
    const [rows] = await db.query(sql);
    res.success(rows, '获取部门信息成功')
}

// 获取单个部门信息
exports.getSimpleDepartment = async (req, res) => {
    const sql = 'SELECT d.id,d.parent_id,d.dept_name,e.full_name FROM ev_department d INNER JOIN ev_employee e ON d.`manager_id`=e.`employee_no` WHERE d.`status` = 1 AND d.`id` = ?;';
    
    const [rows] = await db.query(sql, req.params.id);
    res.success(rows, '获取部门信息成功')
}


// 删除部门
exports.deleteDepartment = async (req, res) => {
    // console.log(req.params.id);
    const sql = 'UPDATE ev_department SET `status` = 0 WHERE id = ?;'
    const [rows] = await db.query(sql, [req.params.id]);
    res.success(rows, '删除部门成功')

}

// 添加部门
exports.addDepartment = async (req, res) => { 
    const sql = 'INSERT INTO ev_department (dept_name,parent_id,manager_id) VALUES (?,?,?);'
    const [rows] = await db.query(sql, [req.body.dept_name, req.body.parent_id, req.body.manager_id]);
    res.success(rows, '添加部门成功')
}

// 修改部门
exports.updateDepartment = async (req, res) => { 
    console.log(req.body,req.params)
    const sql = 'UPDATE ev_department SET dept_name = ?,manager_id = ? WHERE id = ?;'
    const [rows] = await db.query(sql, [req.body.dept_name, req.body.manager_id, req.params.id]);
    res.success(rows, '修改部门成功')
}


