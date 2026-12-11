//This the simple array to create the welcome page and go to the first page then you can go back.
//From the create your own adventure code.
let pageTexts = [];
let choicesTexts = [];
let consequences = [];
let currentPageIndex = 0;
let previousPageIndex = 0;


//This is for the images/backgrounds
let pageImages = [];
let textBoxImage;
let Chi1;
let Chi2;

function preload() {
textBoxImage = loadImage('assets/Box1.jpe');
Chi1 = loadImage('assets/Chi1.png');
Chi2 = loadImage('assets/Chi2.png');

  pageImages[0] = loadImage('assets/Scene1.jpe');
  pageImages[1] = loadImage('assets/Scene2.jpe');

  pageTexts[0] = 'Welcome to Chiikawa Clicker!';
  choicesTexts[0] = 'Press [1] to start';
  consequences[0] = [1];

  pageTexts[1] = 'Click on Chiikawa!';
  choicesTexts[1] = 'Press [b] to return.';
  consequences[1] = [];
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(LEFT, TOP);
  textSize(20);
  currentChi = Chi2;

  Object.keys(pageAudioSrc).forEach((pageIndex) => {
    const audio = new Audio(pageAudioSrc[pageIndex]);
    audio.preload = 'auto';
    audio.volume = 0.9;
    pageAudio[pageIndex] = audio;
  });

  clickAudio = new Audio('assets/Click1.mp3');
  clickAudio.preload = 'auto';
  clickAudio.volume = 0.8;
}
//I used the chat in vscode to help me allinge the images how I wanted.
let currentChi;
const chi2W = 350;
const chi2H = 350;
const chi1W = 450;
const chi1H = 500;
const chi1X = 500;
const chi1Y = 100;

function draw() {
  if (pageImages[currentPageIndex]) {
    drawingContext.filter = 'blur(1px)';
    image(pageImages[currentPageIndex], 0, 0, width, height);
    drawingContext.filter = 'none';
  } else {
    background(0);
  }

  if (currentPageIndex === 1 && currentChi) {
    const imageWidth = currentChi === Chi1 ? chi1W : chi2W;
    const imageHeight = currentChi === Chi1 ? chi1H : chi2H;
    const imageX = currentChi === Chi1 ? chi1X : width / 2 - imageWidth / 2;
    const imageY = currentChi === Chi1 ? chi1Y : height / 2 - imageHeight / 2;
    image(currentChi, imageX, imageY, imageWidth, imageHeight);
  }

  fill(255, 130, 180);
  textSize(60);
  textFont('Lobster');
  text(pageTexts[currentPageIndex], 80, 100, width - 160, height - 130);
  textSize(40);
  textFont('Lobster');
  text(choicesTexts[currentPageIndex], 100, height - 130);

  if (currentPageIndex === 1) {
    fill(255, 130, 180);
    textSize(55);
    textFont('Lobster');
    text('Chiikawas: ' + count, 90, 180);
  }
}

let audioStarted = false;
let clickAudio;

function mousePressed() {

if (!audioStarted) {
  audioStarted = true;
  playSceneAudio(currentPageIndex);
}

  const imageWidth = currentChi === Chi1 ? chi1W : chi2W;
  const imageHeight = currentChi === Chi1 ? chi1H : chi2H;
  const imageX = currentChi === Chi1 ? chi1X : width / 2 - imageWidth / 2;
  const imageY = currentChi === Chi1 ? chi1Y : height / 2 - imageHeight / 2;
  const overChi =
    mouseX >= imageX &&
    mouseX <= imageX + imageWidth &&
    mouseY >= imageY &&
    mouseY <= imageY + imageHeight;

  if (currentPageIndex === 1 && currentChi && overChi) {
    clickAudio.currentTime = 0;
    clickAudio.play().catch((error) => {
      console.error('Could not play click sound:', error);
    });
    currentChi = currentChi === Chi2 ? Chi1 : Chi2;
    count++;
  }
}

let count = 0;



function displayCurrentPage() {
  let leftMargin = 100;
  let topMargin = leftMargin;
  let contentWidth = windowWidth - leftMargin * 4;
  let contentMargin = 50;
  let pageTextHeight = windowWidth * 0.9;
  let choicesTextHeight = 125;
  let choicesTextY = topMargin + pageTextHeight + contentMargin;
  let pageNumX = windowWidth / 2;
  let pageNumY = windowHeight * 0.95;
   if (typeof pageImages[currentPageIndex] === 'undefined') {
    background(0);
  } else {
    background(pageImages[currentPageIndex]);
  }

// Draw the story with a window-scaled font, then choices at a fixed size of 20,
// and finally the current page index near the bottom as a navigation reference.
  fill(255, 130, 180);
  textSize(windowWidth / 15);
  text(
    pageTexts[currentPageIndex],
    leftMargin,
    topMargin,
    contentWidth,
    pageTextHeight
  );

  textSize(15);
  text(
    choicesTexts[currentPageIndex],
    leftMargin,
    choicesTextY,
    contentWidth,
    choicesTextHeight
  );

  text(currentPageIndex, pageNumX, pageNumY);
}

//From the create your own adventure code, I added audio to the game. I used the chat in vscode to help me with this.
const pageAudioSrc = {
  0: 'assets/ChiSong.webm',
  1: 'assets/IchikoAoba.webm'
};

let pageAudio = {};

function stopAllAudio() {
  for (const k in pageAudio) {
    const a = pageAudio[k];
    if (!a) continue;
    a.pause();
    try {
      a.currentTime = 0;
    } catch (e) {}
  }
}
function playSceneAudio(index) {
  stopAllAudio();
  const a = pageAudio[index];
  if (a) {
    // playback will succeed after a user gesture (your keypress)
    a.play().catch(() => {});
  }
}
function keyPressed() {
  if (key === 'b') {
    currentPageIndex = previousPageIndex;
    playSceneAudio(currentPageIndex);
  } else {
    const options = consequences[currentPageIndex];
    const choice = parseInt(key);
    const choiceIndex = choice - 1;

    if (
      !isNaN(choice) &&
      choiceIndex >= 0 &&
      choiceIndex < options.length
    ) {
      previousPageIndex = currentPageIndex;
      currentPageIndex = options[choiceIndex];
      playSceneAudio(currentPageIndex);
    }
  }
}