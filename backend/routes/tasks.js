
const express = require("express");
const mongoose = require("mongoose");
const Task = require("../models/Task");
const auth = require("../middleware/auth");

const router = express.Router();

// All routes require authentication
router.use(auth);

// GET all tasks for the logged-in user
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find({
      user: req.userId,
    }).sort({ createdAt: -1 });

    res.status(200).json(tasks);
  } catch (error) {
    console.error("Fetch tasks error:", error.message);
    res.status(500).json({
      message: "Unable to fetch tasks",
    });
  }
});

// CREATE a new task
router.post("/", async (req, res) => {
  try {
    const { title, description, dueDate, priority } = req.body;

    if (!title || !title.trim() || !priority) {
      return res.status(400).json({
        message: "Title and priority are required",
      });
    }

    if (!["low", "medium", "high"].includes(priority)) {
      return res.status(400).json({
        message: "Invalid priority",
      });
    }

    const task = new Task({
      title: title.trim(),
      description: description || "",
      dueDate: dueDate || null,
      priority,
      user: req.userId,
    });

    await task.save();

    res.status(201).json(task);
  } catch (error) {
    console.error("Create task error:", error.message);
    res.status(500).json({
      message: "Unable to create task",
    });
  }
});

// EDIT task details
router.put("/:id", async (req, res) => {
  try {
    const { title, description, dueDate, priority } = req.body;

    // Validate task ID
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid task ID",
      });
    }

    // Validate title
    if (
      typeof title !== "string" ||
      !title.trim()
    ) {
      return res.status(400).json({
        message: "Task title is required",
      });
    }

    // Validate description
    if (
      description !== undefined &&
      typeof description !== "string"
    ) {
      return res.status(400).json({
        message: "Invalid description",
      });
    }

    // Validate priority
    if (!["low", "medium", "high"].includes(priority)) {
      return res.status(400).json({
        message: "Invalid priority",
      });
    }

    // Validate due date
    if (dueDate !== undefined && dueDate !== null && dueDate !== "") {
      if (
        typeof dueDate !== "string" ||
        Number.isNaN(Date.parse(dueDate))
      ) {
        return res.status(400).json({
          message: "Invalid due date",
        });
      }
    }

    // Update only the logged-in user's task
    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.userId,
      },
      {
        title: title.trim(),
        description: description || "",
        dueDate: dueDate || null,
        priority,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.status(200).json({
      message: "Task updated successfully",
      ...task.toObject(),
    });
  } catch (error) {
    console.error("Edit task error:", error.message);
    res.status(500).json({
      message: "Unable to edit task",
    });
  }
});

// UPDATE task completion status
router.patch("/:id", async (req, res) => {
  try {
    const { completed } = req.body;

    if (typeof completed !== "boolean") {
      return res.status(400).json({
        message: "A valid completed status is required",
      });
    }

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid task ID",
      });
    }

    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.userId,
      },
      { completed },
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.status(200).json(task);
  } catch (error) {
    console.error("Update task error:", error.message);
    res.status(500).json({
      message: "Unable to update task",
    });
  }
});

// DELETE a task
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid task ID",
      });
    }

    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.userId,
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.status(200).json({
      message: "Task deleted successfully",
    });
  } catch (error) {
    console.error("Delete task error:", error.message);
    res.status(500).json({
      message: "Unable to delete task",
    });
  }
});

module.exports = router;
