const names = ["Seshu", "Manikanta", "Ganesh", "Dattu","Sai Krishna"];
const descriptions = ["JAVA SCRIPT", "REACT JS", "FRONTEND DEVELOPMENT", "FULL STACK DEVELOPMENT", "BACKEND DEVELOPMENT"];

function User(name, role) {
    this.name = name;
    this.role = role;
}

User.prototype.login = function () {
    return "logged in";
};

User.prototype.submit = function () {
    return "submitted assignment";
};

User.prototype.join = function () {
    return "joined class";
};

User.prototype.complete = function () {
    return "completed project";
};

const users = [];
let output = "";

names.forEach((name, i) =>{
    users.push(new User(name, descriptions[i]));

    output += `
        <div class="user-card">
            <p class="name">${users[i].name}  <span>${users[i].role}</span></p>
            <p id="desc${i}"></p>
            <button onclick="showText(${i}, 'login')">Login</button>
            <button onclick="showText(${i}, 'submit')">Submit Assignment</button><br>
            <button onclick="showText(${i}, 'join')">Join class</button>
            <button onclick="showText(${i}, 'complete')">Project completion</button>
        </div>
    `;
});

document.getElementById("container").innerHTML = output;

function showText(index, action) {
    document.getElementById("desc" + index).innerText =
        users[index].name + " " + users[index][action]();
}





























// const name = ["seshu", "sai", "sai krishna", "krishna"];
// const description = ["student", "teacher", "mentor", "admin"];

// function User(name, description) {
//     this.name = name;
//     // this.description = description;
// }

// const div = document.getElementById("container");
// div.innerHTML = `
//         <div id="header">
//             <h1 class="name" id="name"></h1>
//             <p id="description"></p>
//             <button id="login-btn" class="login">login</button>
//             <button id="submit-btn" class="submit">Submit Assignment</button><br>
//             <button id="join-btn" class="join">Join class</button>
//             <button id="complete-btn" class="complete">project completion</button>
//         </div>
// `;