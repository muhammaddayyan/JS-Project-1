var sratuss = document.querySelector("h5");
var btn = document.querySelector("#add");
var check = 0;

btn.addEventListener("click",function(){
  if( check == 0){
  sratuss.innerHTML = "Friend"
  sratuss.style.color = "green"
  btn.innerHTML = "Remove Friend"
  check = 1
}else{
  sratuss.innerHTML = "Stranger"
  sratuss.style.color = "red"
  btn.innerHTML = "Add Friend"
  check = 0
  }
})
