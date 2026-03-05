let inputuser = document.getElementById("input-username");
let inputpassword = document.getElementById("input-password");
let button = document.getElementById("js-button");
let login = [];
let cleanbutton = document.getElementById("clean-button");

button.addEventListener("click", function () {
  console.log("Click detected . . .");

  let user = {
    username: inputuser.value,
    password: inputpassword.value,
  };

  login.push(user);
  localStorage.setItem("logins", JSON.stringify(login));
  console.clear();
  console.log(login);
});

cleanbutton.addEventListener("click", function () {
  login = [];
  localStorage.removeItem("logins")
  console.clear();
  console.log("Logs cleared!");
});
