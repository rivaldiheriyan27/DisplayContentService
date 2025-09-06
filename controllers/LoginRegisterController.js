class LoginRegisterController {
  static login(req, res, next) {
    res.send("Login");
  }

  static register(req, res, next) {
    res.send("Register");
  }
}

module.exports = { LoginRegisterController };
