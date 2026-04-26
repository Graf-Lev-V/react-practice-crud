export default function TodoItem({id, text, handleDelete, handleComplete, status}) {
    return (
        <>
            <p style={{textDecoration: status === 'completed' ? 'line-through' : 'none'}}>{text}</p>
            <button onClick={() => handleComplete(id)}>{status === "active" ? "Complete" : "Undo"}</button>
            <button onClick={() => handleDelete(id)}>Delete</button>
        </>
    )
}