import TodoItem from "./TodoItem"

export default function TodoList({list, handleDelete, handleComplete}) {
    return (
        <>
        {list.map((item) => 
        <TodoItem 
            key={item.id} 
            id={item.id} 
            text={item.text} 
            handleDelete={handleDelete} 
            handleComplete={handleComplete} 
            status={item.status}
        />)}
        </>
    )
}