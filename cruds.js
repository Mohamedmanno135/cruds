let title = document.querySelector(".first");
let price = document.querySelector(".price");
let taxes = document.querySelector(".taxes");
let ads = document.querySelector(".ads");
let discount = document.querySelector(".discount");
let total = document.querySelector(".total");
let create = document.querySelector(".create");
let count = document.querySelector(".second-text");
let category = document.querySelector(".third-text");

//* get total
function gettotal() {
  if (price.value != "") {
    let result = +price.value + +taxes.value + +ads.value - +discount.value;
    total.innerHTML = result;
    total.style.background = "green";
  } else {
    total.style.background = "red";
    total.innerHTML = "total";
  }
}

//* Creat and storage
let allproducts;
if (localStorage.st != null) {
  allproducts = JSON.parse(localStorage.st);
} else {
  allproducts = [];
}

create.onclick = function () {
  let products = {
    title: title.value.toLowerCase(),
    price: price.value,
    taxes: taxes.value,
    ads: ads.value, 
    discount: discount.value,
    total: total.innerHTML,
    category: category.value.toLowerCase(),
    count: count.value,
  };

  //* count
  if(title.value != ""){
      if (mood === "creat") {
    if (products.count > 1) {
      for (let k = 0; k < products.count; k++) {
        allproducts.push(products);
      }
    } else {
      allproducts.push(products);
    }
  } else {
    allproducts[temp] = products;
    mood = "  ";
    create.innerHTML = "creat";
    count.style.display = "block";
  }
  }


  localStorage.setItem("st", JSON.stringify(allproducts));
  console.log(allproducts);
  cleardata();
  readdata();
};

//* clear
function cleardata() {
  title.value = "";
  price.value = "";
  taxes.value = "";
  ads.value = "";
  discount.value = "";
  total.innerHTML = "";
  category.value = "";
  count.value = "";
}

//* read data
function readdata() {
  let table = "";
  for (let i = 0; i < allproducts.length; i++) {
    table += `
    <tr>
    <td>${i}</td>
    <td>${allproducts[i].title}</td>
    <td>${allproducts[i].price}</td>
    <td>${allproducts[i].taxes}</td>
    <td>${allproducts[i].ads}</td>
    <td>${allproducts[i].discount}</td>
    <td>${allproducts[i].total}</td>
    <td>${allproducts[i].category}</td>
    <td><button class = "update1" onclick = "updatedata(${i})">update</button></td>
    <td><button onclick = "deletedata(${i})">delete</button></td>
    </tr>
    `;
    gettotal();
  }
  document.querySelector(".all").innerHTML = table;

  // //* delete and delete All
  let btndelete = document.querySelector(".deleteall");
  if (allproducts.length > 0) {
    btndelete.innerHTML = `
    <button onclick = "deleteall()" class="btndeleteall">delete All(${allproducts.length})</button>
    `;
  } else {
    btndelete.innerHTML = ``;
  }
}
readdata();

//* delete
function deletedata(i) {
  allproducts.splice(i, 1);
  localStorage.st = JSON.stringify(allproducts);
  readdata();
}

//* delete All
function deleteall() {
  localStorage.clear();
  allproducts.splice(0);
  readdata();
}

//* update
let mood = "creat";
let temp;

//* update
function updatedata(i) {
  title.value = allproducts[i].title;
  price.value = allproducts[i].price;
  taxes.value = allproducts[i].taxes;
  ads.value = allproducts[i].ads;
  discount.value = allproducts[i].discount;
  gettotal();
  category.value = allproducts[i].category;
  count.style.display = "none";
  create.innerHTML = "update";
  mood = "update";
  temp = i;
  scroll({
    top: 0,
    behavior: "smooth",
  });
}

//* search
function getsearchmood(id) {
  let search = document.querySelector(".first-output");
  if (id === "searchtitle") {
    search.placeholder = "title";
    searchmood = "title1";
  } else {
    search.placeholder = "category";
    searchmood = "category";
  }
  search.focus();
}

let searchmood = "title1";

function searchdata(value) {
  let table = "";
  if (searchmood === "title1") {
    for (let i = 0; i < allproducts.length; i++) {
      if (allproducts[i].title.toLowerCase().includes(value.toLowerCase())) {
        table += `
        <tr>
        <td>${i}</td>
        <td>${allproducts[i].title}</td>
        <td>${allproducts[i].price}</td>
        <td>${allproducts[i].taxes}</td>
        <td>${allproducts[i].ads}</td>
        <td>${allproducts[i].discount}</td>
        <td>${allproducts[i].total}</td>
        <td>${allproducts[i].category}</td>
        <td><button class="update1" onclick="updatedata(${i})">update</button></td>
        <td><button onclick="deletedata(${i})">delete</button></td>
        </tr>
        `;
      }
    }
  } else {
    for (let i = 0; i < allproducts.length; i++) {
      if (allproducts[i].category.toLowerCase().includes(value.toLowerCase())) {
        table += `
        <tr>
        <td>${i}</td>
        <td>${allproducts[i].title}</td>
        <td>${allproducts[i].price}</td>
        <td>${allproducts[i].taxes}</td>
        <td>${allproducts[i].ads}</td>
        <td>${allproducts[i].discount}</td>
        <td>${allproducts[i].total}</td>
        <td>${allproducts[i].category}</td>
        <td><button class="update1" onclick="updatedata(${i})">update</button></td>
        <td><button onclick="deletedata(${i})">delete</button></td>
        </tr>
        `;
      }
    }
  }

  if (table === "") {
    table = "<tr><td colspan='10'>No Resault</td></tr>";
  }

  document.querySelector(".all").innerHTML = table;
}
