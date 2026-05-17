let pesanan=[];

function showPage(id){

document.querySelectorAll(
".page"

).forEach(

x=>x.classList.add(
"hide"

));

document.getElementById(
id

).classList.remove(
"hide"

);

}



function openPopup(){

popup.style.display=
"block";

}



function tambah(){

let nama=
document.getElementById(
"nama"

).value;


let layanan=
document.getElementById(
"layanan"

).value;


let metode=
document.getElementById(
"metode"

).value;


pesanan.push(

[nama,
layanan,
"Diproses",
metode]

);


render();

popup.style.display=
"none";

}



function render(){

data.innerHTML="";


pesanan.forEach(x=>{

data.innerHTML +=

`

<tr>

<td>${x[0]}</td>

<td>${x[1]}</td>

<td>${x[2]}</td>

<td>${x[3]}</td>

</tr>

`;

});

}



JsBarcode(
"#barcode",

"INV2026-001"

);



new Chart(

document.getElementById(
"grafik"

),

{

type:"bar",

data:{

labels:
["Jan","Feb","Mar"],

datasets:[{

label:
"Pendapatan",

data:
[4,6,8]

}]

}

});