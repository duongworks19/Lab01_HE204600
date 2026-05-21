import avatar from "./assets/hero.png";
import { useState } from "react";
import "./App.css";

const name = "Nguyen Nghia Huong Duong";
const id = "HE204600";
const class_id = "SE2004 - NJ";
const major = "Computer Science";
const hobbies = ["Reading", "Swimming", "Coding"];


function Heading() {
  return (
    <>
      <img src={avatar} alt="Avatar" />
      <h1>{name}</h1>
      <p>ID: {id}</p>
      <p>Class: {class_id}</p>
    </>
  );
}

function Paragraph() {
  const [likeCount, setLikeCount] = useState(0);
  return (
    <>
      <p>Major: {major}</p>
      <ul><Button /></ul>
      <button onClick={() => setLikeCount(likeCount + 1)}>Like</button>
      <p>Likes: {likeCount}</p>
      <ul>
        {hobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>
    </>
  );
}

function Button() {
  const [isOnline, setIsOnline] = useState(false);
  return (
    <button onClick={() => setIsOnline(!isOnline)}>
      {isOnline ? "Offline" : "Online"}
    </button>
  );
}

function ToggleDarkMode() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  return (
    <button onClick={() => setIsDarkMode(!isDarkMode)}>
      {isDarkMode ? "Light Mode" : "Dark Mode"}
    </button>
  );
}

function App() {
  return (
    <div>
      <Heading />
      <Paragraph />
      <ToggleDarkMode />
    </div>
  )
}

export default App
