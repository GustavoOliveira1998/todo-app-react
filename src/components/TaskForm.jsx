import { useState } from 'react';

function TaskForm({ onAddTask }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    function handleSubmit(event) {
        event.preventDefault();

        if (!title.trim()) return;

        onAddTask(title, description);

        setTitle('');
        setDescription('');
}

return (
    <form onSubmit={handleSubmit}>
        <input
            type="text"
            placeholder="Titulo da Tarefa"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
        />
        <input
            type="text"
            placeholder="Descrição da Tarefa(opcional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">Adicionar Tarefa</button>
    </form>
);
}

export default TaskForm;