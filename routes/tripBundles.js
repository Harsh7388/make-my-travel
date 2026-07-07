import express from 'express';
import TripBundle from '../models/TripBundle.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.tier) filter.tier = req.query.tier;

    const bundles = await TripBundle.find(filter);
    res.json(bundles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const bundle = await TripBundle.findById(req.params.id);
    if (!bundle) return res.status(404).json({ error: 'Bundle not found' });
    res.json(bundle);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const bundle = await TripBundle.create(req.body);
    res.status(201).json(bundle);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const bundle = await TripBundle.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!bundle) return res.status(404).json({ error: 'Bundle not found' });
    res.json(bundle);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const bundle = await TripBundle.findByIdAndDelete(req.params.id);
    if (!bundle) return res.status(404).json({ error: 'Bundle not found' });
    res.json({ message: 'Bundle deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
