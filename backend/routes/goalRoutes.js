const express = require("express")
const router = express.Router()
const {getGoals, setGoal, UpdateGoal, DeleteGoal} = require("../controllers/goalController")

router.route("/").get(getGoals).post(setGoal)
router.route("/:id").put(UpdateGoal).delete(DeleteGoal)

module.exports = router 