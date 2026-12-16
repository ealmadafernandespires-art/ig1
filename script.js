console.log("Hello from Hallway!");

const likeButtons = document.querySelectorAll(".like-btn");

likeButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    const post = button.closest(".post");
    const countEL= post.querySelector(".like-count");
    let count = Number(countEL.textContent);
    count++;
});

if (button.classList.contains("liked")) {
  button.classList.remove("liked");
  button.textContent = "💛";
  count = count - 1;
} else {
  button.classList.add("liked");
  button.textContent = "❤";
  count = count + 1;
}

    countEL.textContent = count;
  });
}); 



// Hallway JavaScript — we start this on Day 3
