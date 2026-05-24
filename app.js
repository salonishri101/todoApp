let input=document.getElementById("todo-input");
let addBtn=document.getElementById("add-btn");
let todoList=document.getElementById("todo-list");




addBtn.addEventListener("click", function(){
    let todoText=input.value;


    if(todoText.trim() !== ""){
        todoText=todoText.trim();
        let li=document.createElement("li");
       let span = document.createElement("span");
span.textContent = todoText;
li.appendChild(span);
        // checkbox=document.createElement("input");
        // checkbox.type="checkbox";
        // li.prepend(checkbox);
        todoList.appendChild(li);
        input.value="";
       li.style.color = "darkblue";
li.style.fontSize = "25px";

li.style.display = "flex";
li.style.justifyContent = "space-between";
li.style.alignItems = "center";

li.style.marginBottom = "10px";
li.style.width = "300px";
        


        let deleteBtn=document.createElement("button");
        deleteBtn.textContent="Delete";
        
       deleteBtn.style.marginLeft = "50px";
deleteBtn.style.padding = "5px 10px";
        // delelteBtn.style.textAlign="center";
        li.appendChild(deleteBtn);

        deleteBtn.addEventListener("click", function(){
            todoList.removeChild(li);
        });


let checkbox=document.createElement("input");
checkbox.type="checkbox";
checkbox.style.marginRight="10px";
li.prepend(checkbox);
checkbox.style.marginRight="10px";
    console.log("Button clicked");

    checkbox.addEventListener("change", function(){
       if (checkbox.checked) {
        span.style.textDecoration = "line-through";
        span.style.color = "gray";
    } 
    else {
        span.style.textDecoration = "none";
        span.style.color = "darkblue";
    }



    }

)

    }
}
);