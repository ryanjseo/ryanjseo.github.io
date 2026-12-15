/* Cave and Bats, two interactive sketches by Ryan Seo (Processing, March 2020).
   The particle movement builds on a sketch by Raven Kwok (openprocessing.org/sketch/143842).
   Compiled from the original .pde files with Processing.js. Changes for the web: the canvas fits the page, and painted bats are not redrawn. */
const SKETCHES = {};
SKETCHES.cave = (function($p) {
var Particle = (function() {
function Particle() {
var $this_1 = this;
function $superCstr(){$p.extendClassChain($this_1)}
$this_1.loc = null;
$this_1.vel = null;
$this_1.acc = null;
$this_1.lifeSpan = 0;
$this_1.passedLife = 0;
$this_1.dd = 0;
$this_1.t = 0;
$this_1.dead = false;
$this_1.alpha = 0;
$this_1.weight = 0;
$this_1.weightRange = 0;
$this_1.decay = 0;
$this_1.xOfst = 0;
$this_1.yOfst = 0;
$this_1.size = 0;
$this_1.degree = 0;
$this_1.c = 0x00000000;
function update$0() {
if($this_1.passedLife>=$this_1.lifeSpan){
$this_1.dead = true;
}else{
$this_1.passedLife++;
}

		$this_1.t = $this_1.t+$this_1.dd;
		if ($this_1.t % 30 == 0) {
$this_1.dd = -$this_1.dd;
}

		      		$this_1.alpha = 255;
		     $this_1.weight = $p.parseFloat($this_1.lifeSpan-$this_1.passedLife)/$this_1.lifeSpan * $this_1.weightRange;

    $this_1.acc.set(0,0);

     		var rn =   $p.random($p.TWO_PI);
    var mag =  10*$p.noise(($this_1.loc.y-$p.frameCount)*.01, ($this_1.loc.x-$p.frameCount)*.01);

		     var dir =  new $p.PVector($p.cos(rn),$p.sin(rn));
    $this_1.acc.add(dir);
    $this_1.acc.mult(mag);

		     $this_1.vel.add($this_1.acc);
    $this_1.vel.mult($this_1.decay);
    $this_1.vel.limit(3);
    $this_1.loc.add($this_1.vel);
}
$p.addMethod($this_1, 'update', update$0, false);
function display$0() {
$p.noStroke();
		$p.fill($this_1.c, $this_1.alpha);

		$p.pushMatrix();
		$p.translate($this_1.loc.x, $this_1.loc.y);
		$p.rotate($this_1.degree);

		$p.beginShape();
		$p.curveVertex(-30*$this_1.size,(-25+$this_1.t)*$this_1.size);
		$p.curveVertex(-30*$this_1.size,(-25+$this_1.t)*$this_1.size);
		$p.curveVertex(-10*$this_1.size, (-20+$this_1.t/2)*$this_1.size);
		$p.curveVertex(0, 0);

		$p.endShape($p.CLOSE);

		$p.beginShape();
		$p.curveVertex(30*$this_1.size,(-25+$this_1.t)*$this_1.size);
		$p.curveVertex(30*$this_1.size,(-25+$this_1.t)*$this_1.size);
		$p.curveVertex(10*$this_1.size, (-20+$this_1.t/2)*$this_1.size);
		$p.curveVertex(0, 0);

		$p.endShape($p.CLOSE);

		$p.beginShape();
		$p.vertex(-5*$this_1.size, -10*$this_1.size);
		$p.vertex(-3*$this_1.size, -15*$this_1.size);
		$p.vertex(-2*$this_1.size, -12*$this_1.size);
		$p.vertex(1*$this_1.size, -12*$this_1.size);
		$p.vertex(3*$this_1.size, -15*$this_1.size);
		$p.vertex(5*$this_1.size, -10*$this_1.size);
		$p.vertex(0, 0);
		$p.endShape($p.CLOSE);

		$p.popMatrix();
}
$p.addMethod($this_1, 'display', display$0, false);
function $constr_4(x, y, xOfst, yOfst){
$superCstr();

$this_1.loc = new $p.PVector(x, y);

    var randDegrees =  $p.random(360);
    $this_1.vel = new $p.PVector($p.cos($p.radians(randDegrees)), $p.sin($p.radians(randDegrees)));
    $this_1.vel.mult($p.random(5));

    $this_1.acc = new $p.PVector(0,0);
    $this_1.lifeSpan = $p.parseInt($p.random(30, 90));
    $this_1.decay = $p.random(0.75, 0.9);
    $this_1.c = $p.color($p.random(255),$p.random(255),255);
    $this_1.weightRange = $p.random(3,10);
		$this_1.alpha = 0;
		$this_1.t = 0;
		$this_1.dd = 10;
		$this_1.size = $p.random(0.2 , 0.8);
		$this_1.degree = $p.random(0, 2*$p.PI);

    $this_1.xOfst = xOfst;
    $this_1.yOfst = yOfst;
}

function $constr() {
if(arguments.length === 4) { $constr_4.apply($this_1, arguments); } else $superCstr();
}
$constr.apply(null, arguments);
}
return Particle;
})();
$p.Particle = Particle;

var pts = null;
var img = null,sky = null;
var onPressed = false;
var first =  1;

function setup() {
$p.smooth();
  $p.rectMode($p.CENTER);
  pts = new $p.ArrayList();
	$p.size($p.W, $p.H);
}
$p.setup = setup;
setup = setup.bind($p);

function mousePressed() {
onPressed = true;
}
$p.mousePressed = mousePressed;
mousePressed = mousePressed.bind($p);

function mouseReleased() {
onPressed = false;
}
$p.mouseReleased = mouseReleased;
mouseReleased = mouseReleased.bind($p);

var y;
var rain =  50;
var speed =  1;
function draw() {
$p.background(100);
	var n =  0;

	$p.strokeWeight(1);
	for (var x =  1;  x<=$p.width;  x++) {
y = $p.map($p.noise(n), 0, 1, 0, 300);
		n = n + 0.01;
		$p.stroke(0);
		$p.line(x,0,x,y);
}

	for (var x =  1;  x<=$p.width;  x++) {
y = $p.map($p.noise(n), 0, 1, 0, 400);
		n = n + 0.01;
		$p.stroke(0, 100);
		$p.line(x,0,x,y);
}

	for (var x =  1;  x<=$p.width;  x++) {
y = $p.map($p.noise(n), 0, 1, $p.height-200, $p.height);
		n = n + 0.01;
		$p.stroke(0);
		$p.line(x,$p.height,x,y);
}

	$p.strokeWeight(3);
	$p.line(100, rain, 100, rain+5);
	rain = rain+speed;
	speed = speed + 3;

	$p.noStroke();
	$p.fill(255, 100);
	$p.ellipse($p.mouseX, $p.mouseY, 100, 100);
	$p.ellipse($p.mouseX, $p.mouseY, 150, 150);
	$p.ellipse($p.mouseX, $p.mouseY, 200, 200);

  if (onPressed) {
for (var i = 0; i<1; i++) {
var newP =  new Particle($p.mouseX, $p.mouseY, i+pts.size(), i+pts.size());
      pts.add(newP);
}
}

  for (var i = pts.size()-1;  i>-1;  i--) {
var p =  pts.get(i);
		if (p.loc.x < 0 || p.loc.x > $p.width || p.loc.y < 0 || p.loc.y > $p.height) {
pts.remove(i);
			continue;
}
    if (p.dead) {
pts.remove(i);
			continue;
}else{
p.update();
   	  p.display();
}
}
}
$p.draw = draw;
draw = draw.bind($p);

});
SKETCHES.bats = (function($p) {
var Particle = (function() {
function Particle() {
var $this_1 = this;
function $superCstr(){$p.extendClassChain($this_1)}
$this_1.loc = null;
$this_1.vel = null;
$this_1.acc = null;
$this_1.lifeSpan = 0;
$this_1.passedLife = 0;
$this_1.dd = 0;
$this_1.t = 0;
$this_1.dead = false;
$this_1.alpha = 0;
$this_1.weight = 0;
$this_1.weightRange = 0;
$this_1.decay = 0;
$this_1.xOfst = 0;
$this_1.yOfst = 0;
$this_1.size = 0;
$this_1.degree = 0;
$this_1.c = 0x00000000;
function update$0() {
if($this_1.passedLife>=$this_1.lifeSpan){
$this_1.dead = true;
}else{
$this_1.passedLife++;
}

		$this_1.t = $this_1.t+$this_1.dd;
		if ($this_1.t % 30 == 0) {
$this_1.dd = -$this_1.dd;
}

		      		$this_1.alpha = 255;
		     $this_1.weight = $p.parseFloat($this_1.lifeSpan-$this_1.passedLife)/$this_1.lifeSpan * $this_1.weightRange;

    $this_1.acc.set(0,0);

     		var rn =   $p.random($p.TWO_PI);
    var mag =  10*$p.noise(($this_1.loc.y-$p.frameCount)*.01, ($this_1.loc.x-$p.frameCount)*.01);

		     var dir =  new $p.PVector($p.cos(rn),$p.sin(rn));
    $this_1.acc.add(dir);
    $this_1.acc.mult(mag);

		     $this_1.vel.add($this_1.acc);
    $this_1.vel.mult($this_1.decay);
    $this_1.vel.limit(3);
    $this_1.loc.add($this_1.vel);
}
$p.addMethod($this_1, 'update', update$0, false);
function display$0() {
$p.noStroke();
		$p.fill($this_1.c, $this_1.alpha);

		$p.pushMatrix();
		$p.translate($this_1.loc.x, $this_1.loc.y);
		$p.rotate($this_1.degree);

		$p.beginShape();
		$p.curveVertex(-30*$this_1.size,(-25+$this_1.t)*$this_1.size);
		$p.curveVertex(-30*$this_1.size,(-25+$this_1.t)*$this_1.size);
		$p.curveVertex(-10*$this_1.size, (-20+$this_1.t/2)*$this_1.size);
		$p.curveVertex(0, 0);

		$p.endShape($p.CLOSE);

		$p.beginShape();
		$p.curveVertex(30*$this_1.size,(-25+$this_1.t)*$this_1.size);
		$p.curveVertex(30*$this_1.size,(-25+$this_1.t)*$this_1.size);
		$p.curveVertex(10*$this_1.size, (-20+$this_1.t/2)*$this_1.size);
		$p.curveVertex(0, 0);

		$p.endShape($p.CLOSE);

		$p.beginShape();
		$p.vertex(-5*$this_1.size, -10*$this_1.size);
		$p.vertex(-3*$this_1.size, -15*$this_1.size);
		$p.vertex(-2*$this_1.size, -12*$this_1.size);
		$p.vertex(1*$this_1.size, -12*$this_1.size);
		$p.vertex(3*$this_1.size, -15*$this_1.size);
		$p.vertex(5*$this_1.size, -10*$this_1.size);
		$p.vertex(0, 0);
		$p.endShape($p.CLOSE);

		$p.popMatrix();
}
$p.addMethod($this_1, 'display', display$0, false);
function $constr_4(x, y, xOfst, yOfst){
$superCstr();

$this_1.loc = new $p.PVector(x, y);

    var randDegrees =  $p.random(360);
    $this_1.vel = new $p.PVector($p.cos($p.radians(randDegrees)), $p.sin($p.radians(randDegrees)));
    $this_1.vel.mult($p.random(5));

    $this_1.acc = new $p.PVector(0,0);
    $this_1.lifeSpan = $p.parseInt($p.random(30, 90));
    $this_1.decay = $p.random(0.75, 0.9);
    $this_1.c = $p.color($p.random(255),$p.random(255),255);
    $this_1.weightRange = $p.random(3,10);
		$this_1.alpha = 0;
		$this_1.t = 0;
		$this_1.dd = 10;
		$this_1.size = $p.random(0.2 , 0.8);
		$this_1.degree = $p.random(0, 2*$p.PI);

    $this_1.xOfst = xOfst;
    $this_1.yOfst = yOfst;
}

function $constr() {
if(arguments.length === 4) { $constr_4.apply($this_1, arguments); } else $superCstr();
}
$constr.apply(null, arguments);
}
return Particle;
})();
$p.Particle = Particle;

var pts = null;
var img = null,sky = null;
var onPressed = false;
var first =  1;

function setup() {
$p.smooth();
  $p.rectMode($p.CENTER);
  pts = new $p.ArrayList();
	$p.size($p.W, $p.H);
}
$p.setup = setup;
setup = setup.bind($p);

function mousePressed() {
onPressed = true;
}
$p.mousePressed = mousePressed;
mousePressed = mousePressed.bind($p);

function mouseReleased() {
onPressed = false;
}
$p.mouseReleased = mouseReleased;
mouseReleased = mouseReleased.bind($p);

function draw() {
if (onPressed) {
for (var i = 0; i<1; i++) {
var newP =  new Particle($p.mouseX, $p.mouseY, i+pts.size(), i+pts.size());
      pts.add(newP);
}
}

  for (var i = pts.size()-1;  i>-1;  i--) {
var p =  pts.get(i);
		if (p.loc.x < 0 || p.loc.x > $p.width || p.loc.y < 0 || p.loc.y > $p.height) {
pts.remove(i);
			continue;
}
    if (p.dead) {
p.display(); pts.remove(i); // already painted on the canvas
}else{
p.update();
   	  p.display();
}
}
}
$p.draw = draw;
draw = draw.bind($p);

});
