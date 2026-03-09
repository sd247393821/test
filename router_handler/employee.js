const db = require('../db/index');


// 获取员工信息
exports.getEmployee = async (req, res) => {
    if (req.params.id) {
        const sql = 'SELECT *  FROM ev_employee WHERE id=?;';
        const [rows] = await db.query(sql, [req.params.id]);
        return res.success(rows, '查询员工详细信息成功')
    }
    if (!req.query.page || !req.query.pagesize) {
        // return res.cc('参数不完整')
        req.query.page = 1
        req.query.pagesize = 100
    }
    const sql = 'SELECT e.id, e.`employee_no`, e.`full_name`,d.`dept_name`, e.`join_date`, e.`form`, e.`work_status`, p.`position_name` FROM ev_employee e INNER JOIN ev_department d ON e.`department_id` = d.`id` INNER JOIN ev_position p ON e.`position_id` = p.`position_id` WHERE e.status=1 LIMIT ? OFFSET ?;'
    const pageIndex = (req.query.page - 1) * req.query.pagesize;
    const [rows] = await db.query(sql, [+req.query.pagesize, pageIndex]);
    const [total] = await db.query('SELECT COUNT(*) AS total FROM ev_employee WHERE status=1;')
    data = {
        rows,
        total: total[0].total
    }
    res.success(data, '获取员工信息成功')
}


// 删除员工
exports.deleteEmployee = async (req, res) => {
    if (!req.params.id) return res.error('请选择要删除的员工')
    const sql = 'UPDATE ev_employee SET status = 0 WHERE id = ?;';
    const [rows] = await db.query(sql, [+req.params.id]);
    res.success(rows, '删除员工成功')
}


// 修改员工信息
exports.updateEmployee = async (req, res) => {
    if (!req.body.id) return res.error('请选择要修改的员工')
    const sql = 'UPDATE ev_employee SET ? WHERE id = ?;';
    const [rows] = await db.query(sql, [req.body, req.body.id]);
    res.success(rows, '修改员工信息成功')

}

// 添加员工信息
exports.addEmployee = async (req, res) => {
    console.log(req.body);
    try {
        const sql = 'INSERT INTO ev_employee SET ?;';
        const [rows] = await db.query(sql, [req.body]);
        res.success(rows, '添加员工成功')
    } catch (error) {
        res.cc(error)
    }

}