import { activities } from "../data/activities";
import "./Planner.css";
import StudyCard from "./Studycard";

export default function Planner() {
return (
    <main id="activities">
    <ul>
        {activities.map(function(activity) {
        return (
            <StudyCard
            key={activity.id}
            activity={activity}
            />
        );
        })}
    </ul>
    </main>
);
}