import { useEffect, useState } from 'react';

const STORAGE_KEY = 'tasks';
export function useTasks() {
    const [tasks, setTasks] = useState([]);

    // Carregar tarefas do localStorage ao montar o hook
    useEffect(() => {
        const storedTasks = localStorage.getItem(STORAGE_KEY);
        if (storedTasks) {
            setTasks(JSON.parse(storedTasks));
        }
    }, []);

    // Salvar tarefas no localStorage sempre que elas mudarem
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }, [tasks]);

    function addTask(title, description) {
        const newTask = {
            id: crypto.randomUUID(),
            title,
            description,
            completed: false,
        };
        setTasks((prevTasks) => [...prevTasks, newTask]);
    }

    function toggleTask(id) {
        setTasks((prevTasks) =>
            prevTasks.map((task) =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    }

    function removeTask(id) {
        setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    }

    return {
        tasks,
        addTask,
        toggleTask,
        removeTask,
    };
}