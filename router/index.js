const {
  LoginRegisterController,
} = require("../controllers/LoginRegisterController");

const router = require("express").Router();

router.post("/login", LoginRegisterController.login);
router.post("/register", LoginRegisterController.register);




module.exports = router;
