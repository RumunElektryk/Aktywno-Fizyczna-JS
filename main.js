let cel = 10000;
let kroki = 0;
let rano = 3500;
let poludnie = 2800;
let wieczor = 4200;
let procent = 0;


kroki += rano;
kroki += poludnie;
kroki += wieczor;
console.log("Dzisiaj zrobiłeś: " + kroki);

if (kroki => 10000) {
    cel *= 1.1;
}
procent = kroki / cel;
procent *= 100;

console.log("Dzisiaj zrobiłeś: " +procent+ "% celu");
console.log("Jutrzejszy cel to: " +cel);
