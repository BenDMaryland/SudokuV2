'use client'
import React, { useState, useEffect } from 'react'

function Todo() {

    const [todoInput, setTodoInput] = useState('')
    const [allTodos, setAllTodos] = useState([])
    const [editingId, setEditingId] = useState(null)
    const [todoEditInput, setTodoEditInput] = useState('')


    function handleAddTodos(e) {
        e.preventDefault()
        if (todoInput.trim()) {  // prevent empty todos
            setAllTodos([...allTodos, { id: Date.now(), text: todoInput, completed: false }])
            setTodoInput('')
        }
    }

    function editHandler(e, todo) {
        console.log("the bad todo is ", todo)
        e.preventDefault()
        setAllTodos((oldAllTodos) =>
            oldAllTodos.map(currentTodo => {
                if (currentTodo.id !== todo.id) return currentTodo
                return { ...currentTodo, text: todoEditInput }
            })
        )
        setTodoEditInput('')
        setEditingId(false)
    }

    function deleteHandler(todoId) {
        setAllTodos((oldAllTodos) =>
            oldAllTodos.filter(todo => todo.id !== todoId)
        )
    }

    function handleComplete(todoId) {
        setAllTodos((oldAllTodos) =>
            oldAllTodos.map(currentTodo => {
                if (currentTodo.id !== todoId) return currentTodo
                return { ...currentTodo, completed: !currentTodo.completed }
            })
        )
    }

    useEffect(() => {

    }, [editingId, allTodos])



    
    return (
        <div>
            <form onSubmit={handleAddTodos}>
                <input placeholder='please input todos'
                    onChange={(e) => { setTodoInput(e.target.value) }}
                    value={todoInput}></input>
                <button >Add</button>
            </form>

            {allTodos.map((todo, i) => {
                return (
                    <form style={{ display: 'flex', }} key={todo.id} onSubmit={(e) => editHandler(e, todo)} >
                        <p >Todo {i + 1}: {todo.text}   </p>
                        <button type="button" onClick={() => {
                            setTodoEditInput(todo.text)
                            setEditingId(todo.id)
                        }}>Edit</button>

                        {editingId === todo.id ? (
                            <>
                                <input
                                    placeholder='edit todo'
                                    onChange={(e, todo) => setTodoEditInput(e.target.value, todo)}
                                    value={todoEditInput}
                                />
                                <button type='submit'>Submit</button>
                            </>
                        ) : null}

                        <input type='checkbox'
                            onChange={() => handleComplete(todo.id)}
                            checked={todo.completed}
                        ></input>
                        <button type="button" onClick={() => { deleteHandler(todo.id) }}>delete</button>
                    </form>
                )
            })}


        </div >
    )
}

export default Todo