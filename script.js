//Partie 1 - Rappel et syntaxe moderne
//Exercice 1 - Variables et portée
console.log("JS chargé!");
var0 = 11.0;
var var1;
let var2;
const var3 = "ch";
console.log(var0);
console.log(var1);
console.log(var2);
console.log(var3);

console.log(typeof var0);
console.log(typeof var1);
console.log(typeof var2);
console.log(typeof var3);
var2 = 8;
console.log(typeof var2);
var2 = true;
console.log(typeof var2);
//tester la portée de deux variables:
function testPortee() {
    if (true) {
        var testvar = "Je suis var";
        let testlet = "Je suis let";
        console.log("Dans le bloc :");
        console.log("var1 =", testvar); // OK
        console.log("var2 =", testlet); // OK
    }}

    console.log("En dehors du bloc :");
    console.log("var1 =", testvar); // OK, var1 est accessible
    //console.log("var2 =", testlet); // erreur:  testlet is not define}
testPortee();
//Réaffecter une const
//var3 = true;
//console.log(typeof var3);//erreur: Assignment to constant variable.

//
//Exercice 2 -Fonctions fléchées
//déclaration classique
function somme(a, b) {
    return (a + b);
}
console.log(somme(4, 2));

//version fléchée avec return explicite
somme = (a, b) => { return a + b };
console.log(somme(4, 2));

//version fléchée avec return implicite
somme = (a, b) => a + b;
console.log(somme(4, 2));
//
//Exercice 3 - Destructuring
const user = { name: "Noor", age: 10, city: "Tunis" };
console.log(typeof user);
let name = user.name;
let age = user.age;
console.log(name + " is aged " + age);
//
//Exercice 4 -Spread Operator
tab1 = [1, 2, 3];
tab2 = [4, 5, 6];
tab = tab1.concat(tab2);
console.log(tab);
tab1copy = tab1;
console.log(tab1copy);
tab1.pop(0);
console.log(tab1);
console.log(tab1copy);
//
//
//Partie 2 - Objets, Classes, Tableaux
//Exercice 5 - Objets simples
livre = { titre: "1984", auteur: "George Orwell", annee: 1949 };
livre.getInfo = () => `Le livre ${livre.titre} est publié en ${livre.annee} de l'auteur ${livre.auteur}`;
console.log(livre.getInfo());
//
//Exercice 6 – Classe ES6
class Etudiant {
    constructor(nom, note) {
        this.nom = nom;
        this.note = note;
    }
    getMention() {
        if (this.note >= 16) {
            return "Très bien";
        } else if (this.note >= 14) {
            return "Bien";
        } else if (this.note >= 10) {
            return "Passable";
        } else {
            return "Échec";
        }
    }

}
const etudiant1 = new Etudiant("Siwar", 17);
const etudiant2 = new Etudiant("Salma", 19);
const etudiant3 = new Etudiant("Nabil", 12);
console.log(`${etudiant1.nom} : ${etudiant1.getMention()}`); 
console.log(`${etudiant2.nom} : ${etudiant2.getMention()}`); 
console.log(`${etudiant3.nom} : ${etudiant3.getMention()}`);
//
//Exercice 7 – Tableaux avancés
const notes = [12, 5, 17, 9, 20];


const somme2 = notes.reduce((acc, note) => acc + note, 0);
const moyenne = somme2 / notes.length;
console.log("Moyenne :", moyenne); // Moyenne : 12.6

const notesDecroissant = [...notes].sort((a, b) => b - a);
console.log("Notes triées décroissant :", notesDecroissant); // [20,17,12,9,5]

const notesSup10 = notes.filter(note => note >= 10);
console.log("Notes ≥ 10 :", notesSup10); // [12,17,20]


//Partie 3- Asynchronisme et API (1h)
//Exercice 8 – Promesse simple
// Fonction qui retourne une promesse qui se résout après ms millisecondes
const wait = ms => new Promise(res => setTimeout(res, ms));

console.log("Début");

wait(2000).then(() => {
    console.log("Fin");
})
