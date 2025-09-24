const messageButton = document.getElementById("messageButton")
const accessUserMessage = document.getElementById("userMessage")
const viewMessages = document.querySelector('.viewMessages')
const chatBotDiv = document.querySelector('.chatBotDiv')


 import { io } from "socket.io-client";





const socket = io("http://localhost:3000");


socket.on("connect", () => {




})



messageButton.addEventListener("click", (event) => {
  const inputCleaned = accessUserMessage.value.trim();
  socket.emit('ChatMessage', {value: inputCleaned})
  accessUserMessage.value = ''
 
})

chatBotDiv.style.visibility = "hidden"
document.addEventListener("DOMContentLoaded", (event) => {
chatBotDiv.style.visibility = "visible"
})

function getAllData(data) {
   const updatedData = [...data, ...Array.from(viewMessages)]
  return updatedData
}

 socket.on("data", ({doesDataExist, data}) => {


  if (doesDataExist) {
    
    getAllData(data).forEach((messages, index) => {
     const previousMessages = document.createElement("span");
        previousMessages.textContent = `${messages.sent_message} from ${messages.username}`
    if (index  % 2 === 0) {
      previousMessages.style.color = "green"
      
    } else {
      previousMessages.style.color = "red"
    }
    previousMessages.style.display ="block"
     viewMessages.appendChild(previousMessages)
    })
  }
  if (!doesDataExist) {
    const newText = document.createElement("h1");
    newText.innerText = 'No existing messages found, please create a ticket by sending an inquiry below'
    document.body.appendChild(newText)
  }
  



    const observer = new MutationObserver((mutationsList, observer) => {
      
   
   
    })

    observer.observe(document.querySelector(".viewMessages"), {subtree:true, childList:true})



const id =  setInterval(() => {
  if (viewMessages.length === 0) {
    clearInterval(id)
  }
  const first = viewMessages.querySelector("span");
  if (first) first.remove();
}, 1000);


 })



socket.on("updateMessage", (e) => {
  const lastChild = viewMessages.lastChild;
   const {sent_message, username} = e.rows[0];
  const spanElement = document.createElement('span');
  spanElement.textContent = `${sent_message} from ${username}`
 if (lastChild.style.color === "green") {
    spanElement.style.color = "red"
 } else {
  spanElement.style.color = "green"
 }

 viewMessages.appendChild(spanElement)
  

 


})















