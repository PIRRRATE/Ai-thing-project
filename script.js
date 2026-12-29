let video;
let detector;
let objects = [];

function setup(){

let canvas = createCanvas(640,480);
canvas.parent("canvasContainer");

video = createCapture(VIDEO);
video.size(640,480);
video.hide();

detector = ml5.objectDetector('cocossd', modelLoaded);

}

function modelLoaded(){
detectObjects();
}

function detectObjects(){

// Wait until the camera has delivered a frame
if(video.elt.readyState < 2){
setTimeout(detectObjects,100);
return;
}

detector.detect(video,function(error,results){

if(error){
console.error(error);
setTimeout(detectObjects,1000);
return;
}

objects = results;
detectObjects();

});

}

function draw(){

image(video,0,0,width,height);

// Boxes are in camera pixels, so scale them to the canvas
let sx = width/video.elt.videoWidth;
let sy = height/video.elt.videoHeight;

for(let i=0;i<objects.length;i++){

let obj = objects[i];

stroke(0,255,0);
strokeWeight(3);
noFill();

rect(obj.x*sx,obj.y*sy,obj.width*sx,obj.height*sy);

fill(0,255,0);
textSize(16);

let percent = Math.round(obj.confidence*100);

text(obj.label+" "+percent+"%",obj.x*sx+5,obj.y*sy+20);

}

// Show the most confident detection, or reset when there is none
let top = objects[0];
let label = top ? top.label : "None";
let score = (top ? Math.round(top.confidence*100) : 0)+"%";

document.getElementById("object").textContent=label;
document.getElementById("accuracy").textContent=score;
document.getElementById("tableObject").textContent=label;
document.getElementById("tableAccuracy").textContent=score;

}