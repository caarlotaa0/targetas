let borrarFondo = true // limpia cada frame
let useColorA = true // alternar colores

function setup() {
  createCanvas(1000, 600);
  background(121, 102, 147); //cambio a rojo
  noStroke();//sin borde
}

function draw() {
  if(borrarFondo) background(230, 228, 191) //limpia o no
  //elegir color simple A/B
  if(useColorA){
    fill(0)
  } else {
  fill(150)
}
 ellipse(mouseX, mouseY, 30, 20); 
}

function mousePressed(){
  useColorA = !usarColorA

}

function keyPressed(){
  if(key == 'b'|| key == 'B'){
    borrarFondo = !borrarFondo
  }
}
