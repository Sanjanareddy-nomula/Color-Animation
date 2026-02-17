var a=document.querySelector(".btn");
var body=document.querySelector("body")
a.addEventListener("click",function(){
    var area=document.createElement("div")
    var x=Math.random()*100
    var y=Math.random()*100
    var r=Math.random()*255
    var g=Math.random()*255
    var b =Math.random()*255
    area.style.backgroundColor="rgb("+r+","+g+","+b+")";
    area.style.position="absolute";
    area.style.top=x+"%"
    area.style.left=y+"%"
    area.style.height="100px";
    area.style.width="100px"

    body.appendChild(area)
})