
let goals=JSON.parse(localStorage.getItem("goals"))||[];
let streak=parseInt(localStorage.getItem("streak")||0);

function addGoal(){
 let v=document.getElementById("goalInput").value;
 if(!v)return;
 goals.push({text:v,done:false});
 localStorage.setItem("goals",JSON.stringify(goals));
 document.getElementById("goalInput").value="";
 render();
}
function toggle(i){
 goals[i].done=!goals[i].done;
 localStorage.setItem("goals",JSON.stringify(goals));
 render();
}
function del(i){
 goals.splice(i,1);
 localStorage.setItem("goals",JSON.stringify(goals));
 render();
}
function render(){
 let ul=document.getElementById("list");
 ul.innerHTML="";
 let done=0;
 goals.forEach((g,i)=>{
  if(g.done)done++;
  let li=document.createElement("li");
  li.innerHTML=`<span onclick="toggle(${i})">${g.done?'✔️ ':''}${g.text}</span>
  <button onclick="del(${i})">🗑</button>`;
  ul.appendChild(li);
 });
 let percent=goals.length?done/goals.length*100:0;
 document.getElementById("bar").style.width=percent+"%";
 if(done&&done===goals.length){streak++;localStorage.setItem("streak",streak)}
 document.getElementById("streak").innerText="🔥 "+streak+" day streak";
}
render();
