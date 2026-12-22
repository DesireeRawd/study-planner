import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Planner from "./components/Planner";

export default function App() {
return (
    <div className="app">
    <Header />
    <Planner />
    <Footer />
    </div>
);
}