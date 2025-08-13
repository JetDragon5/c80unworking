
canvas = document.getElementById("canvasMain");
ctx = canvas.getContext("2d");

color = "black";

ctx.beginPath();
ctx.strokeStyle = color;
ctx.lineWidth = 5;
ctx.arc(200,200,40,0,2*Math.PI);
ctx.stroke();


canvas.addEventListener("mousedown", click);

function click(e)
 {
    console.log("click");
    
    color = document.getElementById("Color").value;
    console.log(color);
    
    mouseX = e.clientX - canvas.offsetLeft;
    mouseY = e.clientY - canvas.offsetRight;


    console.log("x=" + mouseX + ",y=" + mouseY);
    circle(mouseX, mouseY);

}




function circle(mouseX, mouseY)
{
ctx.beginPath();
ctx.strokeStyle = color;
ctx.lineWidth = 5;
ctx.arc(200,200,40,0,2*Math.PI);
ctx.stroke();
}


function clear(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
}










