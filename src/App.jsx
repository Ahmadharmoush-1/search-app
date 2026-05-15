import { useState } from "react";
import "./styles.css";

const articles = [
{
  id: 1,
  title: "Understanding CSS Grid",
  date: "Oct 09, 2018",
  content:
    "CSS Grid is a powerful layout system available in CSS."
},
{
  id: 2,
  title: "Flexbox vs Grid",
  date: "Nov 12, 2019",
  content:
    "Flexbox is one-dimensional while Grid is two-dimensional."
},
{
  id: 3,
  title: "React State Management",
  date: "Jan 05, 2021",
  content:
    "State management in React can be handled using hooks."
}
];

function highlightText(text, query) {
  if (!query) return text;

const regex = new RegExp(`(${query})`, "gi");

  return text.split(regex).map((part, index) =>
  part.toLowerCase() === query.toLowerCase() ? (
   <mark key={index}>{part}</mark>
  )   : (
    part
  )
  );
}

export default function App() {
const [search, setSearch] = useState("");

const filteredArticles = articles.filter((article) => {
  return (
  article.title.toLowerCase().includes(search.toLowerCase()) ||
  article.content.toLowerCase().includes(search.toLowerCase())
  );
});

return (
  <div className="container">
  <h1>Article Search</h1>

<input
  type="text"
  placeholder="Search articles..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>

  <p>{filteredArticles.length} posts found</p>

  {filteredArticles.map((article) => (
    <div className="card" key={article.id}>
    <h2>{highlightText(article.title, search)}</h2>
  <small>{article.date}</small>
  <p>{highlightText(article.content, search)}</p>
  </div>
  ))}
  </div>
  );
}