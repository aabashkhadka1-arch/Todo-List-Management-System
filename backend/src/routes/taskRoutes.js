import { Router } from "express";
import mongoose from "mongoose";
import Task from "../models/Task.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth);

function validTaskInput(body, partial = false) {
  const errors = [];
  if (!partial || body.title !== undefined) {
    if (typeof body.title !== "string" || !body.title.trim() || body.title.trim().length > 120) {
      errors.push("Title is required and must be 1–120 characters.");
    }
  }
  if (body.description !== undefined &&
      (typeof body.description !== "string" || body.description.length > 1000)) {
    errors.push("Description must be 1,000 characters or fewer.");
  }
  if (body.dueDate !== undefined && body.dueDate !== null &&
      (Number.isNaN(Date.parse(body.dueDate)))) {
    errors.push("Due date must be a valid date.");
  }
  if (body.isCompleted !== undefined && typeof body.isCompleted !== "boolean") {
    errors.push("isCompleted must be true or false.");
  }
  return errors;
}

router.get("/", async (req, res, next) => {
  try {
    const filter = { user: req.userId };
    if (req.query.completed === "true") filter.isCompleted = true;
    if (req.query.completed === "false") filter.isCompleted = false;
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json({ tasks });
  } catch (err) { next(err); }
});

router.post("/", async (req, res, next) => {
  try {
    const errors = validTaskInput(req.body || {});
    if (errors.length) return res.status(400).json({ message: errors.join(" ") });
    const task = await Task.create({
      user: req.userId,
      title: req.body.title.trim(),
      description: req.body.description || "",
      dueDate: req.body.dueDate || null
    });
    res.status(201).json({ task });
  } catch (err) { next(err); }
});

router.get("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid task ID." });
    const task = await Task.findOne({ _id: req.params.id, user: req.userId });
    if (!task) return res.status(404).json({ message: "Task not found." });
    res.json({ task });
  } catch (err) { next(err); }
});

router.put("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid task ID." });
    const errors = validTaskInput(req.body || {});
    if (errors.length) return res.status(400).json({ message: errors.join(" ") });
    const updates = {
      title: req.body.title.trim(),
      description: req.body.description || "",
      dueDate: req.body.dueDate || null
    };
    if (req.body.isCompleted !== undefined) updates.isCompleted = req.body.isCompleted;
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.userId }, updates, { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ message: "Task not found." });
    res.json({ task });
  } catch (err) { next(err); }
});

router.patch("/:id/complete", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid task ID." });
    if (typeof req.body?.isCompleted !== "boolean") return res.status(400).json({ message: "isCompleted must be true or false." });
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      { isCompleted: req.body.isCompleted }, { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ message: "Task not found." });
    res.json({ task });
  } catch (err) { next(err); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid task ID." });
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!task) return res.status(404).json({ message: "Task not found." });
    res.json({ message: "Task deleted successfully.", id: task._id });
  } catch (err) { next(err); }
});

export default router;
