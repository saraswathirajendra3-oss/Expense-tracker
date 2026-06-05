let expenseamount = document.getElementById("expenseamount");
let budgetamount = document.getElementById("budgetamount");
let balanceamount = document.getElementById("balanceinput");
let add = document.getElementById("addbutton");
let addexpenseamount = document.getElementById("addexpenseamount");
let text = document.getElementById("textcontent");
let listoftransactions = document.getElementById("listoftransactions");
let budgetbuttonfinal = document.getElementById("budgetamountbutton1");
let budgetinput = document.getElementById("budgetamountinput");
add.addEventListener("click", function(){
    
    if(Number(budgetamount.innerText) <= 0)
        { window.alert("please enter the budget");
             addexpenseamount.value = "";
             text.value = "";


        }else{

    
    //window alert
    if(addexpenseamount.value === "" || text.value === ""){
        window.alert("please enter the valid credentails");  
    } else {
        //transcation  creation

    localStorage.setItem("budget",budgetamount.textContent);
    const li = document.createElement("li");
    li.classList.add("litransaction");
    //text
    let textinput = document.createElement("span");
    textinput.innerText = text.value;
    textinput.classList.add("textinput");
    //newexpense
    let inputexpenseamount = document.createElement("span");
    inputexpenseamount.innerText = addexpenseamount.value;
    inputexpenseamount.classList.add("inputexpenseamount")
    //appending
    li.appendChild(textinput);
    li.appendChild(inputexpenseamount);
    //remove or trash
    let button = document.createElement("i");
    button.classList.add("fa-solid","fa-trash");
    button.classList.add("button");
    li.appendChild(button);
    //set in localstorage
    let user = {
        fortext: text.value,
        price: addexpenseamount.value

    };
    let uniquekey = Date.now();
    li.dataset.key = uniquekey;
    localStorage.setItem(uniquekey,JSON.stringify(user));
    //convert to numbers
    let currentbalance = Number(balanceamount.textContent);
    let currentexpense = Number(expenseamount.textContent);
    let newexpense = Number(addexpenseamount.value);
    //update the amounts
    balanceamount.textContent = currentbalance - newexpense ;
    expenseamount.textContent = currentexpense + newexpense;
    listoftransactions.appendChild(li);
    //removing text and value
    addexpenseamount.value = "";
    text.value = "";


    //remove transaction
    button.addEventListener("click",function removetransaction(){
    let deletedprice = Number(inputexpenseamount.textContent);
    balanceamount.textContent = Number(balanceamount.textContent) + deletedprice;
    expenseamount.textContent = Number(expenseamount.textContent) - deletedprice;
    localStorage.removeItem(uniquekey);
    li.remove()});
}
}
}
);



budgetbuttonfinal.addEventListener("click",function budgetadding(){
    if(Number(balanceamount.innerText ) > 0){
        window.alert("in past u alredy given the budget");
        return;
    }
    budgetamount.innerText = budgetinput.value;
    balanceamount.textContent= budgetinput.value;
    budgetinput.value = "";
});

//window onloading
window.onload = function (){
   for(let i=0;i<localStorage.length;i++){
       let key = localStorage.key(i);
       let data = JSON.parse(localStorage.getItem(key));

       if(key.startsWith("budget")){
        let savedbudget = JSON.parse(localStorage.getItem(key));
        budgetamount.textContent = savedbudget;
        balanceamount.textContent = savedbudget;
       }

       if(data && data.fortext && data.price){

            const li = document.createElement("li");
            li.classList.add("litransaction");
            li.dataset.key = key;
            //text
            let textinput = document.createElement("span");
            textinput.innerText = data.fortext;
            textinput.classList.add("textinput");
            //addexpense
            let inputexpenseamount = document.createElement("span");
            inputexpenseamount.innerText = data.price;
            inputexpenseamount.classList.add("inputexpenseamount");
            li.append(textinput);
            li.append(inputexpenseamount);

            let icon = document.createElement("i");
            icon.classList.add("fa-solid","fa-trash");
            icon.classList.add("button");
            li.append(icon);
            listoftransactions.appendChild(li);
            // balance
            let currentbalance = Number(balanceamount.textContent);
            let currentexpense = Number(expenseamount.textContent);
            

            balanceamount.textContent =  currentbalance - Number(data.price);
            expenseamount.textContent =  currentexpense + Number(data.price);
           

            //button
            icon.addEventListener("click",function removetransaction(){
            let deletedprice = Number(inputexpenseamount.textContent);
            balanceamount.textContent = deletedprice + Number(balanceamount.textContent);
            expenseamount.textContent = Number(expenseamount.textContent) - deletedprice;

            localStorage.removeItem(li.dataset.key);

            li.remove()});



    
    }

}
}

//budget button adding
