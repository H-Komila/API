
let card = document.getElementById("card");

function api() {
    fetch("https://jsonplaceholder.typicode.com/comments")
        .then(response => response.json())
        .then(data => {
            data.forEach(list => {
                card.innerHTML += `
              <div class = "box">
                 <b class ="post">${list.postId}</b> <br>
                 <i class ="id">${list.id}</i>
                 <h1 class ="name">${list.name}</h1>
                 <a class ="email" href="${list.email}">${list.email}</a>
                 <p class = "text">${list.body}</p>
                 </div>

            `;
            });
        });
}

api();
