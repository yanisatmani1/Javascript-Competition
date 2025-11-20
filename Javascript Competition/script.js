function changeColor(squareId) {
    var square = document.getElementById(squareId);
    var randomColor = getRandomColor();

    ;square.style.backgroundColor = randomColor;
}

function getRandomColor() {
    var letters = '0123456789ABCDEF';
    var color='#';
    for (var i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}
var grid=document.getElementsByClassName("flash");
var interval =setInterval(flashColors,200);
function flashColors() {
    for (var i=0;i<grid.length;i++){
        var color=getRandomColor();
        grid[i].style.backgroundColor=color;
    } 
}