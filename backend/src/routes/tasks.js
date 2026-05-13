const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// GET all tasks (filter by status or tag)
router.get('/', async (req, res, next) => {
  try {
    const { status, tag, priority } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (tag) filter.techTags = tag;
    if (priority) filter.priority = priority;
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: tasks.length, data: tasks });
  } catch (err) { next(err); }
});

// GET single task
router.get('/:id', async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) { res.status(404); return next(new Error('Task not found')); }
    res.json({ success: true, data: task });
  } catch (err) { next(err); }
});

// POST create task
router.post('/', async (req, res, next) => {
  try {
    const { title, description, priority, techTags, dueDate } = req.body;
    if (!title) { res.status(400); return next(new Error('Title is required')); }
    const task = await Task.create({ title, description, priority, techTags, dueDate });
    res.status(201).json({ success: true, data: task });
  } catch (err) { next(err); }
});

// PATCH update status (drag & drop style)
router.patch('/:id/status', async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['todo', 'in-progress', 'done'].includes(status)) {
      res.status(400); return next(new Error('Invalid status'));
    }
    const task = await Task.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!task) { res.status(404); return next(new Error('Task not found')); }
    res.json({ success: true, data: task });
  } catch (err) { next(err); }
});

// PUT full update
router.put('/:id', async (req, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!task) { res.status(404); return next(new Error('Task not found')); }
    res.json({ success: true, data: task });
  } catch (err) { next(err); }
});

// DELETE task
router.delete('/:id', async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) { res.status(404); return next(new Error('Task not found')); }
    res.json({ success: true, message: 'Task deleted' });
  } catch (err) { next(err); }
});

module.exports = router;
