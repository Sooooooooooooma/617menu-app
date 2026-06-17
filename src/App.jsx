import { useState } from "react"

function App() {
  const menus = [
    {id: 1, name: "カレー", category: "ご飯"},
    {id: 2, name: "オレンジジュース", category: "飲み物"},
    {id: 3, name: "アイス", category: "デザート"},

  ]

  const categories = ["全部", "ご飯","飲み物","デザート"]

  const [selectedCategory, setSelectedCategory] = useState("全部")

  const filteredMenus = menus.filter(
    (menu) => selectedCategory === '全部' || menu.category ===selectedCategory
  )

  const handleClick=(category)=>{
    setSelectedCategory(category)
    console.log(category);
  }

  return (
    <>
      <h1 className="app">メニューアプリ</h1>
      <p>ボタンをクリックすると、カテゴリごとにメニューを絞り込めます。</p>
      <div>
        {categories.map((category) => (
          <button className="bu"
          key={category}
          onClick={() => handleClick(category)}>
            {category}
          </button>
        )
          
        )}
      </div>
      <ul>
        {filteredMenus.map((menu) => (
          <li key={menu.id}>{menu.name}</li>

        ))}
      </ul>
    </>
  )
}

export default App