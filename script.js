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
        caption: "Check out the moost recent changes in our cafeteria! #food #campus🍕🍽",
        likes: 67,
        liked: false,
        time: " 4 days ago"
    }
 ];

 let posts = starterPosts;

const feed=document.getElementById("#feed");

function createPostHTML(post) {
    let heart = "💖";
    let likedClass = "";
    if (post.liked) {
        heart = "❤️";
        likedClass = "liked";
    }

    return `
    <article class="post"> data-id="${post.id}">
    <div class="post-header">
    <div class="avatar">${post.username.charAt[0].toUpperCase()}</div>\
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
    <button class="like-button ${likedClass}">${heart}</button>
    <button class="icon-btn"> </button>
    <button class="icon-btn">🔗</button>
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

renderFeed();