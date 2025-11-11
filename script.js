let arr = [];
let input = document.querySelector("#movie");
let button1 = document.querySelector("#b1");
let button2 = document.querySelector("#b2");
let movieCount = document.querySelector("p");
let list = document.querySelector("ul");
function addMovies() {
  let name = input.value.trim();
  if (name === "") {
    alert("Wrong Input! Please enter a movie name.");
    return;
  }
  arr.push(name);
  input.value = "";
  showMovies();
}
function showMovies() {
  list.innerHTML = "";
  arr.forEach((movie, index) => {
    let li = document.createElement("li");
    li.textContent = movie;
    li.addEventListener("click", function () {
      arr.splice(index, 1);
      showMovies();
    });
    list.appendChild(li);
  });
  movieCount.textContent = "Movie Count: " + arr.length;
}
function clearList() {
  arr = [];
  showMovies();
}
