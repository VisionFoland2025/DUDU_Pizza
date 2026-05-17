import { useState } from "react";

const categories = [
  "Все",
  "Мясные",
  "Вегетарианская",
  "Гриль",
  "Острые",
  "Закрытые",
];

function Categories() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className='categories'>
      <ul>
        {categories.map((cat, i) => (
          <li
            key={cat}
            className={activeIndex === i ? "active" : ""}
            onClick={() => setActiveIndex(i)}
          >
            {cat}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Categories;
