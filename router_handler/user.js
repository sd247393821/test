// 引入数据库模块
const db = require('../db/index');
// 引入bcrypt模块
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken')
const config = require('../config');


// exports.regUser = async (req, res) => {
//   try {
//     // 1. 验证输入数据
//     const { username, password } = req.body;

//     // 2. 查询用户名是否已存在
//     const userExists = await checkUsernameExists(username);
//     // console.log(userExists)
//     if (userExists) {
//       return res.cc('用户名已存在！')
//     }

//     // 3. 异步哈希密码（不阻塞事件循环）
//     req.body.password = await bcrypt.hash(password, 10);


//     // 4. 创建用户记录
//     const newUser = await createUser(req.body);

//     // 5. 成功响应
//     res.json({
//       code: 200,
//       message: '注册用户成功',
//       userId: newUser.insertId
//     });

//   } catch (error) {
//     console.error('注册过程中出错:', error);

//     // 6. 安全错误处理（检查响应状态）
//     if (!res.headersSent) {
//       res.cc('服务器内部错误，请稍后再试', code = 500)
//     }
//   }
// };


exports.login = async (req, res) => {
  const { username, password } = req.body;
  if (username != 'admin' || password != '123456') return res.cc('用户名或密码错误')
  const token = jwt.sign({ username }, config.jwtSecretKey, { expiresIn: '3d' });
  res.success({ token }, '登录成功')
};



// --- 辅助函数 ---
// 检查用户名是否存在
async function checkUsernameExists(username) {

  const sql = 'SELECT COUNT(id) AS count FROM ev_users WHERE username = ?';
  // console.log('SQL:', sql);
  const [rows] = await db.query(sql, [username]); // 注意解构数组
  // console.log(rows);
  return rows[0].count > 0;
}
// 密码验证
async function checkPassword(username, password) {
  const sql = 'SELECT * FROM ev_users WHERE username = ?';
  const [rows] = await db.query(sql, [username]);
  // console.log(rows);
  if (rows.length === 0) return false;
  // 验证密码
  const valid = await bcrypt.compare(password, rows[0].password);
  // console.log(valid);
  return valid;
}

// 生成token
// function createToken(username) {
//   const token = jwt.sign(username, config.jwtSecretKey, { expiresIn: '3d' })
//   return token 
// }

async function createUser(obj) {
  const sql = 'insert into ev_users set ?';
  console.log(obj)
  // 使用参数化查询防止SQL注入
  const [results] = await db.query(sql, obj);
  // console.log(results)
  // 验证插入是否成功
  if (results.affectedRows !== 1) {
    throw new Error('数据库插入失败：受影响行数不为1');
  }
  // console.log(results)
  return results;
}