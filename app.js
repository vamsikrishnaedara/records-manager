let db
let tableBody=document.querySelector("#table tbody")

let request=indexedDB.open("CompanyDB",1)

request.onupgradeneeded=function(e){
db=e.target.result
db.createObjectStore("records",{keyPath:"id",autoIncrement:true})
}

request.onsuccess=function(e){
db=e.target.result
loadData()
}

function addRow(data={}){

let row=document.createElement("tr")

row.innerHTML=`
<td><input value="${data.sno||''}"></td>
<td><input value="${data.name||''}"></td>
<td><input value="${data.userid||''}"></td>
<td><input value="${data.password||''}"></td>
<td><button class="deleteBtn" onclick="deleteRow(this)">Delete</button></td>
`

tableBody.appendChild(row)

}

function deleteRow(btn){
btn.parentElement.parentElement.remove()
}

function saveData(){

let rows=document.querySelectorAll("tbody tr")

let tx=db.transaction("records","readwrite")
let store=tx.objectStore("records")

store.clear()

rows.forEach(row=>{

let inputs=row.querySelectorAll("input")

store.add({
sno:inputs[0].value,
name:inputs[1].value,
userid:inputs[2].value,
password:inputs[3].value
})

})

alert("Saved in IndexedDB")

}

function loadData(){

let tx=db.transaction("records","readonly")
let store=tx.objectStore("records")

let req=store.getAll()

req.onsuccess=function(){

req.result.forEach(r=>addRow(r))

}

}

function searchRows(){

let q=document.getElementById("search").value.toLowerCase()

document.querySelectorAll("tbody tr").forEach(r=>{

let inputs=r.querySelectorAll("input")
let rowText=""
inputs.forEach(input=>rowText+=input.value.toLowerCase()+" ")

r.style.display=rowText.includes(q)?"":"none"

})

}

if("serviceWorker" in navigator){
navigator.serviceWorker.register("service-worker.js")
}

document.getElementById("search").addEventListener("keydown", function(event) {
if (event.key === "Enter") {
searchRows();
}
});