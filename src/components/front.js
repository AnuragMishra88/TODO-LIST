import React, { useState } from "react";
// import React, { useState } from 'react';

function Starting() {
  const [task, setask] = useState("");

  const addtask = () => {
    let e = document.getElementById("tasks");
    let newtext = e.value;
    setask(newtext);
  };

  // const removetask=()=>{
  //   setask('');
  //   // addtodoitem();
  // }

  const[todolist,settodolist]=useState([]);

  const addtodoitem=()=>{
    const item ={
    id:todolist.length+1,
    text:task,
    completed:false
    }

    settodolist(prev=>[...prev,item]);
    setask("");

  }

  const toggleCompleted=(id)=>{

    settodolist(todolist.map(t=>{
      if(t.id===id){
        
        return {...t,
          completed : !t.completed}
      }
      else{
        return t;
      }

    }))
  };

  const deletetodo=(id)=>{
    settodolist(todolist.filter(t=>
    (t.id!==id)
        
      
  ))
  }
  

  return (
    <div>
      <h1>TODO LIST</h1>
      <center>
        <table border={0} cellPadding={8} cellSpacing={10}>
          <tr>
            <td>
              <input
                type="text"
                id="tasks"
                size={70}
                placeholder="Enter Your task here...."
                onChange={addtask}
              ></input>
            </td>
           
            <td>
              <button onClick={addtodoitem}>ADD TASK</button>
            </td>
          </tr>
          <tr>
            <p>
              <ul>
               {
                  todolist.map((x)=><li key={x.id}>
                    <input type="checkbox" checked={x.completed} onChange={()=>toggleCompleted(x.id)}></input>
                    <span className={x.completed ? "strikeThrough" : ""}>{x.text}</span>
                  <button onClick={()=>deletetodo(x.id)}>Delete</button></li>)}
              </ul>
            </p>
          </tr>
        </table>
      </center>
    </div>
  );
}
export default Starting;
