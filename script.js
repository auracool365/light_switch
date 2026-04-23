const button = document.getElementById("btn");
const bulb = document.getElementById("bulb");
const room = document.getElementById("box");
const statusUpdate = document.getElementById("status");

let isOn = false;

const toggle = () => {
  if (!isOn) {
    bulb.src = "./images/on.jpg";
    room.style.backgroundColor = "yellow";
    statusUpdate.innerHTML = "Light On";
    statusUpdate.style.color = "black";
  } else {
    bulb.src = "./images/off.jpg";
    room.style.backgroundColor = "black";
    statusUpdate.innerHTML = "Light Off";
    statusUpdate.style.color = "white";
  }

  isOn = !isOn;
};

button.addEventListener("click", toggle);
