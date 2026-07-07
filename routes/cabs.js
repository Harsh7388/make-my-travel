import express from 'express';
import Cab from '../models/Cab.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.cabType) filter.cabType = req.query.cabType;

    const cabs = await Cab.find(filter).populate('owner');
    res.json(cabs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const cab = await Cab.findById(req.params.id).populate('owner');
    if (!cab) return res.status(404).json({ error: 'Cab not found' });
    res.json(cab);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const cab = await Cab.create(req.body);
    res.status(201).json(cab);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const cab = await Cab.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!cab) return res.status(404).json({ error: 'Cab not found' });
    res.json(cab);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const cab = await Cab.findByIdAndDelete(req.params.id);
    if (!cab) return res.status(404).json({ error: 'Cab not found' });
    res.json({ message: 'Cab deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
