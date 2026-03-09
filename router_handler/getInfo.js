
exports.getUserInfo = async (req, res) => {
    // console.log(req.user)

    res.success({
        userId: 10001,
        userName: req.user.username
    }, '获取成功')

};




