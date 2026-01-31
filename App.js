const postsDiv = document.getElementById("posts");

let posts = JSON.parse(localStorage.getItem("posts")) || [];

function showPosts() {
  postsDiv.innerHTML = "";
  posts.forEach(post => {
    postsDiv.innerHTML += `
      <div class="post">
        <h2>${post.title}</h2>
        ${post.image ? `<img src="${post.image}">` : ""}
        <p>${post.content}</p>
      </div>
    `;
  });
}

function addPost() {
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;
  const imageInput = document.getElementById("image");

  if (!title || !content) {
    alert("Title aur content likho");
    return;
  }

  if (imageInput.files.length > 0) {
    const reader = new FileReader();
    reader.onload = function () {
      savePost(title, content, reader.result);
    };
    reader.readAsDataURL(imageInput.files[0]);
  } else {
    savePost(title, content, null);
  }
}

function savePost(title, content, image) {
  posts.unshift({ title, content, image });
  localStorage.setItem("posts", JSON.stringify(posts));

  document.getElementById("title").value = "";
  document.getElementById("content").value = "";
  document.getElementById("image").value = "";

  showPosts();
}

function toggleDark() {
  document.body.classList.toggle("dark");
}

showPosts();
