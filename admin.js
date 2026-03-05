let saved = localStorage.getItem("logins");
let logins = JSON.parse(saved);
let output = document.getElementById("output");
console.log(logins);

logins.forEach(function(user) {
    output.innerHTML += "<p>" + user.username + " - " + user.password + "<p>"
}

)

