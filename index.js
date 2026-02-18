let pElem = document.getElementById("szoveg");
let inputElem = document.getElementById("tevekenyseg");
let gombElem = document.getElementById("gomb");

let tevLista = [];


pElem.innerHTML = "valami";

inputElem.value = "másik valami";

gombElem.innerHTML = "kattints";
gombElem.addEventListener("click", fuggvenyem);

function fuggvenyem() {
  console.log("Jó, hogy kattintottál");
  let adat = inputElem.value;
  tevLista.push(adat);
  console.log(tevLista);
  kiir();
}

function kiir() {
  let szoveg = "<ol>";
  for (let index = 0; index < tevLista.length; index++) {
    szoveg += `<li>${tevLista[index]}</li>`;
  }
  szoveg += "</ol>";
  console.log(szoveg);
  pElem.innerHTML = szoveg;
}

/*JS objektum */

let tevObj1 = {
  nev: "Házi feladat elkészíése",
  allapot: "vár magára",
  fontossag: true,
};

let tevObj2 = {
  nev: "vacsora készítése",
  allapot: "folyamatban",
  fontossag: false,
};

console.log(tevObj1.nev);
/*tevObj1.fontossag=true
console.log(tevObj1)
delete tevObj1.allapot
console.log(tevObj1)*/

let tevLista2 = [
  {
    nev: "Házi feladat elkészíése",
    allapot: "vár magára",
    fontossag: true,
  },
  { nev: "vacsora készítése", allapot: "folyamatban", fontossag: false },
];
console.log(tevLista2[1].allapot);

function kiir2() {
    let szoveg="<ol>"
    for (let index = 0; index < tevLista2.length; index++) {
    szoveg +=
        `<li>
            <span>${tevLista2[index].nev} |</span>
            <span><b>állapot:</b>${tevLista2[index].allapot} |</span>
            <span><b>fontosság:</b>${tevLista2[index].fontossag} |</span>
        </li>`;
    }
    szoveg += "</ol>";
    console.log(szoveg);
    pElem.innerHTML = szoveg;
}
kiir2()
