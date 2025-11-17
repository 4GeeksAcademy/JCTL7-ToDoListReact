import React, { useState } from "react";

const TodoItem = ({ task, index, deleteTask, toggleTask }) => {
    return (
        <li 
            className={`todo-item list-group-item d-flex justify-content-between align-items-center px-4 ${task.completed ? 'completed' : ''}`}
        >
            <span 
                className="task-text flex-grow-1"
                onClick={() => toggleTask(index)}
                style={{ cursor: 'pointer' }}
            >
                {task.text}
            </span>
            <span 
                className="delete-icon" 
                onClick={() => deleteTask(index)}
                title="Eliminar tarea individual"
            >
                <i className="fas fa-trash-alt"></i> 
            </span>
        </li>
    );
};

const Home = () => {
    const [tasks, setTasks] = useState([]); 
    const [inputValue, setInputValue] = useState("");

    const handleInputChange = (e) => {
        setInputValue(e.target.value);
    };

    const handleKeyDown = (e) => {
        const newTaskText = inputValue.trim();
        if (e.key === 'Enter' && newTaskText !== "") {
            const newTaskObject = {
                text: newTaskText,
                completed: false
            };
            setTasks([...tasks, newTaskObject]);
            setInputValue("");
        }
    };

    const deleteTask = (indexToDelete) => {
        const updatedTasks = tasks.filter((_, index) => index !== indexToDelete);
        setTasks(updatedTasks);
    };

    const toggleTaskCompletion = (indexToToggle) => {
        const updatedTasks = tasks.map((task, index) => {
            if (index === indexToToggle) {
                return { ...task, completed: !task.completed };
            }
            return task;
        });
        setTasks(updatedTasks);
    };
    
    const deleteCompletedTasks = () => {
        const incompleteTasks = tasks.filter(task => !task.completed);
        setTasks(incompleteTasks);
    };
    const clearAllTasks = () => {
        setTasks([]);
    };

    const emptyListMessage = "No hay tareas, añadir tareas";
    const completedCount = tasks.filter(t => t.completed).length;

    return (
        <div className="container-fluid d-flex justify-content-center mt-5">
            <div className="todo-container p-0 shadow-lg bg-white">
                
                <h1 className="text-center todo-title py-3">To Do List</h1>
                
                <div className="input-group">
                    <input
                        type="text"
                        className="form-control todo-input py-3 border-0 shadow-none"
                        placeholder={tasks.length === 0 ? emptyListMessage : "Añadir tarea..."}
                        value={inputValue}
                        onChange={handleInputChange}
                        onKeyDown={handleKeyDown}
                    />
                </div>
                <ul className="list-group list-group-flush border-top">
                    {tasks.length > 0 ? (
                        tasks.map((task, index) => (
                            <TodoItem
                                key={index} 
                                task={task}
                                index={index}
                                deleteTask={deleteTask}
                                toggleTask={toggleTaskCompletion}
                            />
                        ))
                    ) : (
                        <li className="list-group-item text-muted empty-message px-4 py-3">
                            {emptyListMessage}
                        </li>
                    )}
                </ul>
                <div className="d-flex justify-content-between align-items-center p-2 border-top">
                    <div className="tasks-counter text-muted small px-2">
                        {tasks.length} {tasks.length === 1 ? 'tarea' : 'tareas'} pendiente(s)
                    </div>

                    <div className="actions-group">
                        <button 
                            className="btn btn-warning btn-sm me-2" 
                            onClick={deleteCompletedTasks}
                            disabled={completedCount === 0} 
                        >
                            Eliminar Realizadas
                        </button>
                        <button 
                            className="btn btn-danger btn-sm" 
                            onClick={clearAllTasks}
                            disabled={tasks.length === 0}
                        >
                            Eliminar Todas
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Home;