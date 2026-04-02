import Player from '../models/Player.js';

// GET /api/players
export const getPlayers = async (req, res) => {
  try {
    const players = await Player.find();
    console.log(players);
    res.json(players);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/players/:id
export const getPlayerById = async (req, res) => {
  try {
    const player = await Player.findById(req.params.id);
    if (!player) return res.status(404).json({ message: 'Player not found' });
    res.json(player);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/players
export const createPlayer = async (req, res) => {
  try {
    const { name, email, level } = req.body;
    const exists = await Player.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Email already in use' });

    const player = await Player.create({ name, email, level });
    res.status(201).json(player);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// PUT /api/players/:id
export const updatePlayer = async (req, res) => {
  try {
    const player = await Player.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!player) return res.status(404).json({ message: 'Player not found' });
    res.json(player);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE /api/players/:id
export const deletePlayer = async (req, res) => {
  try {
    const player = await Player.findByIdAndDelete(req.params.id);
    if (!player) return res.status(404).json({ message: 'Player not found' });
    res.json({ message: 'Player deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
