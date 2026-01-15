let text1 = document.getElementById("text1");
let text2 = document.getElementById('text2');
let button1 = document.getElementById('button1');
let button2 = document.getElementById('button2');
const overlay = document.getElementById("fade-overlay");
let audioSilly = new Audio("./assets/audio/silly.mp3");
let audioWind = new Audio("./assets/audio/wind.mp3");
let audioHeartbeat = new Audio("./assets/audio/heartbeat.mp3");

let firstLub = false;


audioSilly.loop = true;
audioWind.loop = true;
audioHeartbeat.loop = true;

audioHeartbeat.muted = true;
audioWind.muted = true;

let count = 0;

text1.style.opacity = "1";
text2.style.opacity = "1";

function showNextSlide(luv) {
  audioSilly.play();
  audioWind.play();
  audioHeartbeat.play();

  if(luv == true && firstLub == false) {
    playLove("./assets/img/rea1.jpg");
  }

  if (count == 0) {
    firstLub = true;
    text1.textContent = "It's a very important question...";
    text2.textContent = "You cannot tell anyone what I'm about to ask you...";
    button1.textContent = "just tell me";

    if(luv == true) {
      playLove("./assets/img/rea2.jpg");
    }

    count ++;
    return;

  } else if (count == 1) {
    text1.textContent = "So you swear to secrecy?";
    text2.textContent = "You promise to not share what you will learn today?";
    button1.textContent = "yes";

    if(luv == true){
      playLove("./assets/img/rea3.jpg");
    }

    count ++;
    return;
  } else if (count == 2) {
    //change music to scary one
    audioSilly.muted = true;
    audioWind.muted = false;

    fadeToBlack();

    //text1 and 2 fade in slowly in white
    //buttons after same format

    text1.textContent = "Would you be willing?";
    text2.textContent = "Willing to take it to the grave?";
    button1.textContent = "Yes.";
    button2.textContent = "Yes.";

    setTimeout(() => {
      bringButtonsAndTextIn();
    }, 5000);

    count++;
    return;
  } else if (count == 3) {
    audioHeartbeat.muted = false;
    [text1, text2, button1, button2].forEach(el => {
      el.style.transition = "none";
      el.style.opacity = "0";
    });

    text1.textContent = "Good. I'm glad I can trust you.";
    text2.textContent = "Do you trust me?";
    button1.textContent = "Yes.";
    button2.textContent = "No.";

    setTimeout(() => {
      bringButtonsAndTextIn();
    }, 50);

    count++;
    return;
  } else if (count == 4) {
    [text1, text2, button1, button2].forEach(el => {
      el.style.transition = "none";
      el.style.opacity = "0";
    });

    text1.textContent = "Riya.";
    text2.style.display = "none";
    button1.textContent = "Yes?";
    button2.textContent = "wot";

    setTimeout(() => {
      bringButtonsAndTextIn();
    }, 50);

    count++;
    return;
  } else if (count == 5) {
    [text1, text2, button1, button2].forEach(el => {
      el.style.transition = "none";
      el.style.opacity = "0";
    });

    text2.style.display = "block";
    text1.textContent = "Will you be?";
    text2.textContent = "Will you be my Valentine?";
    button1.textContent = "Yes.";
    button2.textContent = "No.";

    button2.onmouseover = moveButtonRandomly;

    setTimeout(() => {
      bringButtonsAndTextIn();
    }, 50);

    count++;
    return;
  } else if (count == 6) {
    localStorage.setItem("shouldPlaySilly", "true");
    location.href = "./end.html";
    return;
  }
}

function moveButtonRandomly() {
  const x = Math.random() * (window.innerWidth - button2.offsetWidth);
  const y = Math.random() * (window.innerHeight - button2.offsetHeight);

  button2.style.position = "fixed";
  button2.style.left = x + "px";
  button2.style.top = y + "px";
}

function playLove(pic) {
  let reaSound = new Audio("./assets/audio/rea-tism.mp3");
  reaSound.play();

  let img = document.createElement("img");
  img.src = pic;
  img.classList.add("spinning-rea", "silly-spin");
  document.body.appendChild(img);

  setTimeout(() => {
    img.style.transition = "opacity 0.5s ease";
    img.style.opacity = "0";

    setTimeout(() => {
      img.remove();
      container.classList.remove("shake-screen");
    }, 500);
  }, 2000);
}

function fadeToBlack() {
  overlay.classList.add("active");

  [text1, text2, button1, button2].forEach(el => {
    el.style.opacity = "0";
  });
}

function bringButtonsAndTextIn() {
  [text1, text2, button1, button2].forEach(el => {
    el.classList.add("dark-mode-text");

    el.style.position = "relative";
    el.style.zIndex = "1001";
  });

  fadeInElement(text1, 3000, () => {
    if (text2.style.display === "none") {
      fadeInButtons();
    } else {
      fadeInElement(text2, 3000, fadeInButtons);
    }
  });
}

function fadeInButtons() {
  fadeInElement(button1, 2000, () => {
    fadeInElement(button2, 2000);
  });
}

function fadeInElement(el, duration = 1000, callback) {
  el.style.opacity = "0";
  el.style.transition = `opacity ${duration}ms ease-in-out`;

  setTimeout(() => {
    el.style.opacity = "1";
  }, 50);

  if (callback) {
    setTimeout(callback, duration + 50);
  }
}
