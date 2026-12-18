 const starterPosts = [
    {
        id: 1,
        username: "Soccer_club",
        location: "Room 312",
        image: "images/soccer.jpg",
        caption: "Check out our latest match highlights!",
        likes: 24,
        liked: false,
        time: " 4 hours ago"
    },

    {
        id: 2,
        username: "Student_council",
        location: "Main Hall",
        image: "images/student_council.jpg",
        caption: "Great event today! #studentlife #community",
        likes: 15,
        liked: false,
        time: " 1 hour ago"
    },

    {
        id: 3,
        username: "Music_dept",
        location: "Room 210",
        image: "images/orchestra.jpg",
        caption: "Amazing performance today for our orchestra!",
        likes: 46,
        liked: false,
        time: " 1 day ago"
    },

    {
        id: 4,
        username: "cafeteria",
        location: "Cafeteria",
        image: "images/cafeteria.jpg",
        caption: "Check out the most recent changes in our cafeteria! #food #campus🍕🍽",
        likes: 67,
        liked: false,
        time: " 4 days ago"
    }
 ];

const MY_USERNAME = "Your_name";

 function savePosts() {
    localStorage.setItem("hallway-posts", JSON.stringify(posts));
 }

 function loadPosts() {
    const saved = localStorage.getItem("hallway-posts");
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed)) {
                return parsed;
            }
        } catch (error) {
            console.warn("Could not load saved posts.", error);
        }
    }
    return starterPosts;
 }

let posts = loadPosts();

const feed=document.getElementById("feed");

function createPostHTML(post) {
    let heart = "💖";
    let likedClass = "";
    if (post.liked) {
        heart = "❤️";
        likedClass = "liked";
    }

    return `
    <article class="post" data-id="${post.id}">
    <div class="post-header">
    <div class="avatar">${post.username.charAt(0).toUpperCase()}</div>
    <div>
    <p class="username">${post.username}</p>
    <p class="location">${post.location}</p>
    </div>
    </div>
    <div class="img-wrap">
    <img class="post-img" src="${post.image}" alt="${post.caption}">
    <div class="big-heart">💗</div>
    </div>
    <div class="post-actions">
    <button class="like-button ${likedClass}" type="button" aria-label="Like post">${heart}</button>
    <button class="icon-btn" type="button" aria-label="Comment">💬</button>
    <button class="icon-btn" type="button" aria-label="Share">🔗</button>
    </div>
    <p class="likes"><span class="like-count">${post.likes}</span> likes</p>
    <p class="caption"><strong>${post.username}</strong> ${post.caption}</p>
    <p class="time">${post.time}</p>
    </article>
    `;
}

function renderFeed() {
    feed.innerHTML = "";
    posts.forEach(function(post) {
        feed.innerHTML += createPostHTML(post);
    });
}

function toggleLike(postEl) {
    const id = Number(postEl.dataset.id);
    const post = posts.find(function(p) {
        return p.id === id;
    });
    if (!post) return;

    post.liked = !post.liked;
    if (post.liked) {
        post.likes = post.likes + 1;
    } else {
        post.likes = post.likes - 1;
    }

    const button = postEl.querySelector(".like-button");
    button.classList.toggle("liked");
    if (post.liked) {
        button.textContent = "❤️";
    } else {
        button.textContent = "💛";
    }
    postEl.querySelector(".like-count").textContent = post.likes;
    savePosts();

    savePosts();
}

feed.addEventListener("click", function(event) {
    const likeBtn = event.target.closest(".like-button");
    if (!likeBtn) return;
    toggleLike(likeBtn.closest(".post"));
});

feed.addEventListener("dblclick", function(event) {
    if (!event.target.classList.contains("post-img")) return;

    const postEl = event.target.closest(".post");
    const button = postEl.querySelector(".like-button");
    if (!button.classList.contains("liked")) {
        toggleLike(postEl);
    }

    const bigHeart = postEl.querySelector(".big-heart");
    bigHeart.classList.add("show");
    setTimeout(function() {
        bigHeart.classList.remove("show");
    }, 800);
});

const addBtn = document.querySelector("#add-btn");
const newPostbox = document.querySelector("#new-post");
const form = document.querySelector("#post-form");
const imageChoice = document.querySelector("#image-choice");
const preview = document.querySelector("#preview");
const captionInput = document.querySelector("#caption-input");
const cancelBtn = document.querySelector("#cancel-btn");

addBtn.addEventListener("click", function() {
    newPostbox.classList.remove("hidden");
});

cancelBtn.addEventListener("click", function() {
    newPostbox.classList.add("hidden");
});

imageChoice.addEventListener("change", function() {
    preview.src = imageChoice.value;
});

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const newPost = {
        id: Date.now(),
        username: MY_USERNAME,
        location: "Hallway",
        image: imageChoice.value,
        caption: captionInput.value,
        likes: 0,
        liked: false,
        time: "Just now"
    };

    posts.unshift(newPost);
    savePosts();
    renderFeed();

    newPostbox.classList.add("hidden");
    form.reset();
    preview.src = "";
});

renderFeed();