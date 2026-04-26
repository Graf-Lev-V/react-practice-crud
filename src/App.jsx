import { useState, useEffect } from "react"
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";

export default function App() {

    const [task, setTask] = useState(() => localStorage.getItem('task') || '')
    const [list, setList] = useState(() => {const data = localStorage.getItem('list'); return data ? JSON.parse(data) : []})
    const [filter, setFilter] = useState(() => localStorage.getItem('filter') || 'all')
    const [search, setSearch] = useState(() => localStorage.getItem('search') || '')

    let filteredList = filter === 'all' ? list : list.filter((item) => item.status === filter)
    filteredList = search === '' ? filteredList : filteredList.filter((item) => item.text.toLowerCase().includes(search.toLowerCase()))
    
    function handleSubmit(e) {
        e.preventDefault();
        if (!task.trim()) return;
        setList([...list, {id: crypto.randomUUID(), text: task, status: "active"}])
        setTask('')
    }
    function handleDelete(id) {
        setList(list.filter((item) => item.id !== id))
    }
    function handleComplete(id) {
        setList(list.map((item) => {
            if (item.id === id) return {...item, status: item.status === "active" ? 'completed' : "active"}
            return item;
        }))
    }

    useEffect(() => {
        localStorage.setItem('task', task)
        localStorage.setItem('list', JSON.stringify(list))
        localStorage.setItem('filter', filter)
        localStorage.setItem('search', search)
    }, [task, list, filter, search])
    
    return (
        <>
        <TodoForm handleSubmit={handleSubmit} task={task} setTask={setTask}/>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="search"></input>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option>all</option>
            <option>active</option>
            <option>completed</option>
        </select>
        <TodoList list={filteredList} handleDelete={handleDelete} handleComplete={handleComplete}/>
        </>
    )
}