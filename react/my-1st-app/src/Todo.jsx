// function Todo({task}){
//     return (
//         <li>Task : {task}</li>
//     )
// }
// export default Todo;

//conditional rendering 1
// export default function Todo({task, isDone}){
//     if(isDone === false){
//         return (
//         <li>Finished: {task}</li>
//         )
//     }
//     else{
//         return (
//         <li>Work on: {task}</li>
//         )
//     }
// }

// //conditional rendering 2
// export default function Todo({task, isDone}){
//     if(isDone ){
//         return <li>Finished: {task}</li>    
//     }
//     return  <li>Work on: {task}</li>
//  }

 //conditional rendering 3 ternary operetor
export default function Todo({task, isDone}){
    return(
        <li> {isDone ? 'Finished' : 'Work on'} : {task} </li>
    )
 }
