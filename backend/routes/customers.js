// backend/routes/customers.js
const express = require('express');
const router = express.Router();
const Customer = require('../models/customer');
const { auth } = require('./auth'); // ← Middleware auth يُمرّر req.user.id و role

// Middleware auth: يُمرِّر req.user.id و req.user.role إلى باقي routes

// GET /customers → admin يرى الجميع، user يرى فقط workاته
router.get('/', auth, async (req, res) => {
  try {
    const { id, role } = req.user;

    let customers;
    if (role === 'admin') {
      // admin يرى كل العملاء
      customers = await Customer.findAll();
    } else {
      // user يرى فقط workاته
      customers = await Customer.findAllByUserId(id);
    }

    res.json(customers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /customers/:id
router.get('/:id', auth, async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }

    const { id: userId, role } = req.user;

    // user لا يرى workah غير ملكه
    if (role !== 'admin' && customer.user_id !== userId) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    res.json(customer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /customers
router.post('/', auth, async (req, res) => {
  try {
    const { id: userId, role } = req.user;
    const customerData = req.body;

    // إذا المستخدم ليس admin، فلن يُغيّر user_id
    if (role !== 'admin') {
      customerData.user_id = userId;
    }

    const id = await Customer.create(customerData);
    res.status(201).json({ id, ...customerData });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT /customers/:id
router.put('/:id', auth, async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }

    const { id: userId, role } = req.user;

    // user لا يُعدّل workah غير ملكه
    if (role !== 'admin' && customer.user_id !== userId) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const customerData = req.body;

    // إذا المستخدم ليس admin، فلن يُغيّر user_id
    if (role !== 'admin') {
      customerData.user_id = customer.user_id;
    }

    await Customer.update(req.params.id, customerData);
    res.json({ message: 'Customer updated successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE /customers/:id
router.delete('/:id', auth, async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }

    const { id: userId, role } = req.user;

    // user لا يحذف workah غير ملكه
    if (role !== 'admin' && customer.user_id !== userId) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    await Customer.delete(req.params.id);
    res.json({ message: 'Customer deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /customers/stats
router.get('/stats', auth, async (req, res) => {
  try {
    const { id, role } = req.user;

    let stats;
    if (role === 'admin') {
      stats = await Customer.getStats(); // الإحصائيات الكاملة
    } else {
      stats = await Customer.getStatsByUserId(id); // فقط workاته
    }

    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;