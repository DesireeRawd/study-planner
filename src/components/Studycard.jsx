
import { useState } from "react";
import "./Studycard.css";

export default function StudyCard({ activity }) {
const [count, setCount] = useState(0);

return (
    <li className="study-card">
    <p>{activity.category}</p>

    <h3>{activity.title}</h3>

    <p>{activity.minutes} minutes</p>

    <div className="counter">
        <button onClick={() => setCount(count - 1)} disabled={count === 0}>
        -
        </button>

        <span>{count}</span>

        <button onClick={() => setCount(count + 1)}>
        +
        </button>
    </div>
    </li>
);
}
