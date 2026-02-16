const TaskModel = require("../models/taskModel");

// createTask
const createTask = async (req, res) => {
    try {
        const { title, description } = req.body;
        const newTask = new TaskModel({
            title, 
            description,
            status: 'Pending'
        });
        await newTask.save();
        res.status(200).json({
            status: true,
            message: 'Task created successfully.',
            taskData: newTask
        });
    } catch (error) {
        res.status(500).json({
            status: false,
            message: error.message
        });
    }
};

// getAllTask
const getAllTask = async (req, res) => {
    try {
        const taskData = await TaskModel.find().sort({ createdAt: -1 }).lean().exec();
        res.status(200).json({
            status: true,
            taskData
        });
    } catch (error) {
        res.status(500).json({
            status: false,
            message: error.message
        });
    }
};

// showTask
const showTask = async (req, res) => {
    try {
        const { taskid } = req.params;
        const taskData = await TaskModel.findById(taskid).lean().exec();

        if (!taskData) {
            return res.status(404).json({
                status: false,
                message: 'Task not found'
            });
        }
        res.status(200).json({
            status: true,
            taskData
        });
    } catch (error) {
        res.status(500).json({
            status: false,
            message: error.message
        });
    }
};

// UpdateTask
const updateTask = async (req, res) => {
    try {
        const { taskid } = req.params;
        const { title, description } = req.body;

        const taskData = await TaskModel.findByIdAndUpdate(
            taskid,
            { title, description },
            { new: true }
        );

        if (!taskData) {
            return res.status(404).json({
                status: false,
                message: 'Task not found'
            });
        }

        res.status(200).json({
            status: true,
            message: 'Task updated successfully.',
            taskData
        });
    } catch (error) {
        res.status(500).json({
            status: false,
            message: error.message
        });
    }
};

// Update only status
const updateTaskStatus = async (req, res) => {
    try {
        const { taskid } = req.params;
        const { status } = req.body;
        const allowedStatus = ['Pending', 'Incompleted', 'Completed', 'Failed'];

        if (!allowedStatus.includes(status)) {
            return res.status(400).json({
                status: false,
                message: `Invalid status. Allowed: ${allowedStatus.join(', ')}`
            });
        }

        const taskData = await TaskModel.findByIdAndUpdate(
            taskid,
            { status },
            { new: true }
        );

        if (!taskData) {
            return res.status(404).json({ 
                status: false, 
                message: 'Task not found.' 
            });
        }

        res.status(200).json({
            status: true,
            message: 'Task status updated successfully.',
            taskData
        });
    } catch (error) {
        res.status(500).json({ 
            status: false, 
            message: error.message 
        });
    }
};

// DeleteTask
const deleteTask = async (req, res) => {
    try {
        const { taskid } = req.params;

        const taskData = await TaskModel.findByIdAndDelete(taskid);

        if (!taskData) {
            return res.status(404).json({
                status: false,
                message: 'Task not found'
            });
        }

        res.status(200).json({
            status: true,
            message: 'Task deleted successfully.'
        });
    } catch (error) {
        res.status(500).json({
            status: false,
            message: error.message
        });
    }
};

module.exports = {
    createTask,
    getAllTask,
    showTask,
    updateTask,
    updateTaskStatus,
    deleteTask
};