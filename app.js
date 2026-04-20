function createaccount() {
  window.location.href = "signup.html";
}

function already() {
  window.location.href = "index.html";
}


function signup() {

  var signupEmail = document.getElementById("useremail").value;
  var signupPassword = document.getElementById("userpassword").value;

  if (signupEmail == "" || signupPassword == "") {
    Swal.fire({
      icon: "warning",
      title: "Missing Fields",
      text: "Please enter email and password",
    });
  } else {

    localStorage.setItem("signupEmail", signupEmail);
    localStorage.setItem("signupPassword", signupPassword);

    localStorage.setItem("currentUser", signupEmail);

    Swal.fire({
      icon: "success",
      title: "Signup Successful",
    }).then(() => {
      window.location.href = "index.html";
    });
  }
}


function login() {

  var email = document.getElementById("email").value;
  var password = document.getElementById("password").value;

  if (email == "" || password == "") {
    Swal.fire({
      icon: "warning",
      title: "Missing Fields",
      text: "Please enter email and password",
    });
    return;
  }

  var storedEmail = localStorage.getItem("signupEmail");
  var storedPassword = localStorage.getItem("signupPassword");

  if (email === storedEmail && password === storedPassword) {

   
    localStorage.setItem("currentUser", email);

    Swal.fire({
      icon: "success",
      title: "Login Successful",
    }).then(() => {
      window.location.href = "home.html";
    });

  } else {
    Swal.fire({
      icon: "error",
      title: "Wrong Email or Password",
    });
  }
}


var card = "";
var editIndex = null;

function select(src, element) {
  card = src;

  var img = document.getElementsByName("cardimg");
  for (var i = 0; i < img.length; i++) {
    img[i].classList.remove("select");
  }

  element.classList.add("select");
}

function post() {
  var title = document.getElementById("title").value;
  var description = document.getElementById("description").value;

  var allpost = JSON.parse(localStorage.getItem("post")) || [];

 
  var currentUser = localStorage.getItem("currentUser") || "Guest User";

  if (title.trim() && description.trim() && card !== "") {

    var postobj = {
      title: title,
      description: description,
      card: card,
      user: currentUser, 
      time: new Date().toLocaleString()
    };

    if (editIndex !== null) {
      allpost[editIndex] = postobj;
      editIndex = null;
    } else {
      allpost.unshift(postobj);
    }

    localStorage.setItem("post", JSON.stringify(allpost));

    showPosts();

    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
    card = "";

    var img = document.getElementsByName("cardimg");
    // for (var i = 0; i < img.length; i++) 
    for(var i=img.length-1;i>0;i--){
      img[i].classList.remove("select");
    }

  } else {
    Swal.fire({
      icon: "error",
      title: "Please fill all fields!",
    });
  }
}


function render(data, index) {
  var postContainer = document.getElementById("posts");

  postContainer.innerHTML += `
    <div class="card m-3">

      <div class="card-header d-flex justify-content-between">
        <span>👤 ${data.user}</span>
        <small>${data.time}</small>
      </div>

      <div class="card-body" 
        style="background-image:url('${data.card}'); background-size:cover;">
        
        <h5>${data.title}</h5>
        <p>${data.description}</p>
      </div>

      <div class="ms-auto m-3">
        <button class="postify-btn edit-btn" onclick="editPost(${index})">Edit</button>
         <button class="postify-btn delete-btn" onclick="deletePost(${index})">Delete</button>
      </div>
    </div>
  `;
}


function showPosts() {
  var postContainer = document.getElementById("posts");
  postContainer.innerHTML = "";

  var posts = JSON.parse(localStorage.getItem("post")) || [];

  posts.forEach(function (data, index) {
    render(data, index);
  });
}

function deletePost(index) {
  var post = JSON.parse(localStorage.getItem("post")) || [];

  post.splice(index, 1);

  localStorage.setItem("post", JSON.stringify(post));

  showPosts();
}


function editPost(index) {
  var post = JSON.parse(localStorage.getItem("post")) || [];

  document.getElementById("title").value = post[index].title;
  document.getElementById("description").value = post[index].description;

  card = post[index].card;

  editIndex = index;
}


window.onload = function () {
  showPosts();
};