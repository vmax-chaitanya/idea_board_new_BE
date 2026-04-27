const express = require("express");
const {
  createIdea,
  getIdeas,
  upvoteIdea,
} = require("../controllers/ideas.controller");

const router = express.Router();

router.post("/", createIdea);
router.get("/", getIdeas);
router.post("/:id/upvote", upvoteIdea);

module.exports = router;
