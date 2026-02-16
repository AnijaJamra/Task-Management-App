const express = require('express');
const router = express.Router();
const { createTask, getAllTask, showTask,updateTask, updateTaskStatus, deleteTask} = require('../controllers/taskController');


// GET all tasks
router.get('/', getAllTask);

// GET single task
router.get('/:taskid', showTask);

// CREATE task
router.post('/', createTask)

// UPDATE task
router.put('/:taskid', updateTask);

// UPDATE task status
router.patch('/:taskid/status', updateTaskStatus);

// DELETE task
router.delete('/:taskid', deleteTask);

module.exports = router;
