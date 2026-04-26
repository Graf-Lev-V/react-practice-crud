export default function TodoForm({handleSubmit, task, setTask}) {
    return (
        <>
        <form onSubmit={handleSubmit}>
            <input value={task} onChange={(e) => setTask(e.target.value)} placeholder="task"></input>
            <button type="submit">Add</button> 
        </form>
        </>
    )
}