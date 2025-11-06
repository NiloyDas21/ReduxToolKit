import {createSlice,nanoid} from '@reduxjs/toolkit';

const initialState = {
    todos: [{ id:1, text:"Hello world"}]
}

export const todoSlice =  createSlice({
    name : 'todo',
    initialState,
    reducers:{
        addTodo: (state, action) =>{
            const todo = { 
                id:nanoid(),
                text:action.payload,
            }
            state.todos.push(todo)
        },
        removeTodo: (state,action) => {
            state.todos =state.todos.filter((todo) => todo.id !== action.payload)
        },

        updateTodo : (state,action) => {

            //Code written by me, but wrong
            // state.todos.forEach((todo) =>{
            //     if(todo.id === action.payload){
            //         const updatedtodo ={
            //             id:todo.id,
            //             text:action.payload
            //         }
            //         state.todos.push(updatedtodo)
            //     }
            // })

            const {id,text} = action.payload;
            state.todos.forEach((todo) =>{
                if(todo.id === id){
                    todo.text=text
                }
            })
        }
    }
})


export const {addTodo, removeTodo, updateTodo}=todoSlice.actions

export default todoSlice.reducer;