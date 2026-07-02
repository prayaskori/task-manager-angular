const BIN_URL = 'https://extendsclass.com/api/json-storage/bin/aaaccab';

module.exports = async (req, res) => {
  // Add CORS headers just in case
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { id } = req.query;
  const taskId = id ? parseInt(id, 10) : null;

  try {
    // 1. Fetch current database state from ExtendsClass
    const response = await fetch(BIN_URL);
    if (!response.ok) {
      throw new Error(`Failed to fetch database: ${response.statusText}`);
    }
    const data = await response.json();
    let tasks = data.tasks || [];

    // 2. Route based on Method
    switch (req.method) {
      case 'GET':
        if (taskId !== null) {
          const task = tasks.find(t => t.id === taskId);
          if (!task) {
            return res.status(404).json({ error: 'Task not found' });
          }
          return res.status(200).json(task);
        }
        return res.status(200).json(tasks);

      case 'POST':
        const newTask = req.body;
        if (!newTask.title) {
          return res.status(400).json({ error: 'Title is required' });
        }
        // Assign new sequential ID
        newTask.id = tasks.reduce((max, t) => Math.max(max, t.id || 0), 0) + 1;
        newTask.completed = newTask.completed || false;
        
        tasks.push(newTask);

        // Save back to cloud database
        await saveToCloud(tasks);
        return res.status(201).json(newTask);

      case 'PUT':
        if (taskId === null) {
          return res.status(400).json({ error: 'Task ID is required for update' });
        }
        const taskIndex = tasks.findIndex(t => t.id === taskId);
        if (taskIndex === -1) {
          return res.status(404).json({ error: 'Task not found' });
        }

        tasks[taskIndex] = { ...tasks[taskIndex], ...req.body, id: taskId };

        await saveToCloud(tasks);
        return res.status(200).json(tasks[taskIndex]);

      case 'DELETE':
        if (taskId === null) {
          return res.status(400).json({ error: 'Task ID is required for deletion' });
        }
        const exists = tasks.some(t => t.id === taskId);
        if (!exists) {
          return res.status(404).json({ error: 'Task not found' });
        }

        tasks = tasks.filter(t => t.id !== taskId);

        await saveToCloud(tasks);
        return res.status(200).json({ success: true });

      default:
        return res.status(405).json({ error: `Method ${req.method} not allowed` });
    }
  } catch (error) {
    console.error('API Error:', error);
    return res.status(500).json({ error: 'Internal Server Error', details: error.message });
  }
};

async function saveToCloud(tasks) {
  const response = await fetch(BIN_URL, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tasks })
  });
  if (!response.ok) {
    throw new Error(`Failed to save database: ${response.statusText}`);
  }
}
