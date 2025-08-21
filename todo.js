

function Getupdate() {
  setTimeout(() => {
    let toastLiveExample = document.getElementById("tos");
    let toastBootstrap = bootstrap.Toast.getOrCreateInstance(toastLiveExample);
    toastBootstrap.show();
  }, 20);

  console.log("Updating list..");

  tit = document.getElementById("title").value;
  desc = document.getElementById("desc").value;
  document.getElementById("title").value = "";
  document.getElementById("desc").value = "";

  if (localStorage.getItem("iteamsJson") == null) {
    iteamJsonArray = [];
    iteamJsonArray.push([tit, desc]);
    localStorage.setItem("iteamsJson", JSON.stringify(iteamJsonArray));
  } else {
    iteamJsonArray = localStorage.getItem("iteamsJson");
    iteamJsonArray = JSON.parse(iteamJsonArray);
    iteamJsonArray.push([tit, desc]);
    localStorage.setItem("iteamsJson", JSON.stringify(iteamJsonArray));
  }

  update();
}

function cls() {
  if (confirm("DO you really want to clear?")) {
    
    console.log("Claerr the Q");
    localStorage.clear();
    update();
  }
}

function update() {
  if (localStorage.getItem("iteamsJson") == null) {
    iteamJsonArray = [];
    localStorage.setItem("iteamsJson", JSON.stringify(iteamJsonArray));
  } else {
    iteamJsonArray = localStorage.getItem("iteamsJson");
    iteamJsonArray = JSON.parse(iteamJsonArray);
  }

  //   Poplates the table

  let tbe = document.getElementById("cat");
  let str = "";
  iteamJsonArray.forEach((element, index) => {
    str += ` 
        <tr>
          <th scope="row">${index + 1}</th>
          <td>${element[0]}</td>
          <td>${element[1]}</td>
         <td><button class="btn btn-sm btn-primary" onclick="deleted(${index})">Delete</button> </td>
         


        </tr>`;
  });
  tbe.innerHTML = str;
}

function deleted(item) {
  console.log(item, "delted");
  iteamJsonArray = localStorage.getItem("iteamsJson");
  iteamJsonArray = JSON.parse(iteamJsonArray);
  console.log(iteamJsonArray[item]);

  iteamJsonArray.splice(item, 1);

  localStorage.setItem("iteamsJson", JSON.stringify(iteamJsonArray));
  update();
}

add = document.getElementById("add");

add.addEventListener("click", Getupdate);
update();
