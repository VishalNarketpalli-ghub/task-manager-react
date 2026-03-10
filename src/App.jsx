import { useState } from "react";

export default function App() {
    const [text, setText] = useState("");
    const [priority, setPriority] = useState("low");
    const [tasks, setTasks] = useState([]);

    const addTask = () => {
        if (text.trim() === "") return;

        const newTask = {
            id: Date.now(),
            text,
            priority,
            completed: false,
        };

        setTasks([...tasks, newTask]);
        setText("");
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter((task) => task.id !== id));
    };

    const toggleComplete = (id) => {
        setTasks(
            tasks.map((task) =>
                task.id === id ? { ...task, completed: !task.completed } : task,
            ),
        );
    };

    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const pending = total - completed;

    const priorityStyle = (p) => {
        if (p === "low") return "bg-green-100 text-green-700";
        if (p === "medium") return "bg-yellow-100 text-yellow-700";
        if (p === "high") return "bg-red-100 text-red-700";
    };

    return (
        <div className="min-h-screen bg-gradient-to-r from-indigo-200 to-blue-300 p-10">
            <h1 className="text-4xl font-bold text-center mb-10">
                🚀 Task Manager
            </h1>

            {/* Add Task Card */}

            <div className="bg-white shadow-xl rounded-xl p-6 max-w-3xl mx-auto mb-10 flex gap-4 justify-center">
                <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Enter new task..."
                    className="border rounded-lg p-2 w-64 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />

                <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="border rounded-lg p-2"
                >
                    <option value="low">Low Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="high">High Priority</option>
                </select>

                <button
                    onClick={addTask}
                    className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600 transition"
                >
                    Add Task
                </button>
            </div>

            <div className="flex gap-10 max-w-6xl mx-auto">
                {/* Task List */}

                <div className="flex-1">
                    <h2 className="text-xl font-semibold mb-4">Tasks</h2>

                    {tasks.length === 0 && (
                        <p className="text-gray-600">No tasks yet 🚀</p>
                    )}

                    {tasks.map((task) => (
                        <div
                            key={task.id}
                            className="bg-white shadow-md rounded-lg p-4 mb-4 flex justify-between items-center hover:shadow-lg transition"
                        >
                            <div>
                                <p
                                    className={`text-lg ${
                                        task.completed
                                            ? "line-through text-gray-400"
                                            : ""
                                    }`}
                                >
                                    {task.text}
                                </p>

                                <span
                                    className={`text-xs px-2 py-1 rounded-full ${priorityStyle(
                                        task.priority,
                                    )}`}
                                >
                                    {task.priority}
                                </span>
                            </div>

                            <div className="flex gap-2">
                                <button
                                    onClick={() => toggleComplete(task.id)}
                                    className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                                >
                                    {task.completed ? "Undo" : "Complete"}
                                </button>

                                <button
                                    onClick={() => deleteTask(task.id)}
                                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Summary */}

                <div className="bg-white shadow-xl rounded-xl p-6 w-64 h-fit">
                    <h3 className="text-lg font-bold mb-4">Task Summary</h3>

                    <div className="space-y-2">
                        <p className="flex justify-between">
                            <span>Total Tasks</span>
                            <span className="font-bold">{total}</span>
                        </p>

                        <p className="flex justify-between text-green-600">
                            <span>Completed</span>
                            <span className="font-bold">{completed}</span>
                        </p>

                        <p className="flex justify-between text-red-500">
                            <span>Pending</span>
                            <span className="font-bold">{pending}</span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
