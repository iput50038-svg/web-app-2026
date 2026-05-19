# API仕様書

## POST /api/orders

食券注文情報を送信する

### リクエストJSON

{
  "name": "カレー",
  "price": 450
}

### レスポンスJSON

{
  "message": "注文完了"
}

---

## GET /api/menus/today

今日のおすすめ定食を取得する

### レスポンスJSON

[
  {
    "today": "唐揚げ定食"
  }
]