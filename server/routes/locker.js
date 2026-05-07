const router = require("express").Router();
const { createLocker, getMyLocker } = require("../controllers/lockerController");
const auth = require("../middleware/authMiddleware");

router.post("/create", auth, createLocker);
router.get("/my-locker", auth, getMyLocker);

module.exports = router;