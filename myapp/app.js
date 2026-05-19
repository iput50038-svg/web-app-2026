const express = require('express');
const app = express();

app.use(express.json());

app.post('/api/orders', (req, res) => {
  const { name, price } = req.body;

  console.log({
    name,
    price
  });

  res.json({
    message: '注文完了'
  });
});

app.listen(3000, () => {
  console.log('サーバー起動');
});
app.post('/api/orders', (req, res) => {
  const { name, price } = req.body;

  console.log({
    name,
    price
  });

  res.json({
    message: '注文完了'
  });
});
app.get('/api/menus/today', (req, res) => {
  res.json([
    {
      today: '唐揚げ定食'
    }
  ]);
});