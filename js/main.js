let card = document.getElementById("card");
let loader = document.getElementById("loader");

function api() {
    // Loader ko'rsatish
    loader.style.display = "block";

    fetch("https://jsonplaceholder.typicode.com/comments")
        .then(response => response.json())
        .then(data => {
            data.forEach(list => {
                card.innerHTML += `
                  <div class="box">
                     <b class="post">${list.postId}</b> <br>
                     <i class="id">${list.id}</i>
                     <h1 class="name">${list.name}</h1>
                     <a class="email" href="mailto:${list.email}">${list.email}</a>
                     <p class="text">${list.body}</p>
                  </div>
                `;
            });
        })
        .catch(err => console.error(err))
        .finally(() => {
            // Loaderni yashirish
            loader.style.display = "none";
        });
}

api();
