var Rohit = document.querySelectorAll(".drum").length;

for (let i = 0; i < Rohit; i++) {
  document.querySelectorAll(".drum")[i].addEventListener("click", function () {
    
    var Buttonpressed = this.innerHTML;
     Makesound(Buttonpressed);
    
  });
}

document.addEventListener("keypress", function(event){
    Makesound(event.key)
})

function Makesound(key){

switch (key) {
      case "w":
        var Tom1 = new Audio("sounds/tom-1.mp3");
        Tom1.play();
        break;

      case "a":
        var Tom2 = new Audio("sounds/tom-2.mp3");
        Tom2.play();
        break;

      case "s":
        var Tom3 = new Audio("sounds/tom-3.mp3");
        Tom3.play();
        break;

      case "d":
        var Tom4 = new Audio("sounds/tom-4.mp3");
        Tom4.play();
        break;

      case "j":
        var Snare = new Audio("sounds/snare.mp3");
        Snare.play();
        break;

      case "k":
        var Kick = new Audio("sounds/kick-bass.mp3");
        Kick.play();
        break;

      case "l":
        var crash = new Audio("sounds/crash.mp3");
        crash.play();
        break;

      default:
        console.log("Unknown action");
    };
}