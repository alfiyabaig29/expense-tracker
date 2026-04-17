const express = require('express');
const Expense = require('../models/Expense');

const router = express.Router();

router.post('/', async (req, res) => {
    const { category, amount, comments } = req.body;

    try {
        const newExpense = new Expense({
            category,
            amount,
            comments,
            user: "testuser" // temp user
        });

        await newExpense.save();
        res.status(201).json(newExpense);
    } catch (error) {
        res.status(500).json({ message: "Failed to add expense", error: error.message });
    }
});

router.get('/', async (req, res) => {
    try {
        const expenses = await Expense.find({ user: "testuser" }).sort({ createdAt: -1 });
        res.json(expenses);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch expenses", error: error.message });
    }
});

router.put('/:id', async (req, res) => {
    const { category, amount, comments } = req.body;

    try {
        const updatedExpense = await Expense.findByIdAndUpdate(
            req.params.id,
            { category, amount, comments },
            { new: true }
        );

        res.json(updatedExpense);
    } catch (error) {
        res.status(500).json({ message: "Failed to update expense", error: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await Expense.findByIdAndDelete(req.params.id);
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: "Failed to delete expense", error: error.message });
    }
});

module.exports = router;