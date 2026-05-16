// USERS DATA
const users = [
  {
    pic: "https://i.pravatar.cc/150?img=1",
    name: "Rahul Sharma",
    details: "Frontend Developer",
  },

  {
    pic: "https://i.pravatar.cc/150?img=2",
    name: "Priya Patel",
    details: "UI/UX Designer",
  },

  {
    pic: "https://i.pravatar.cc/150?img=3",
    name: "Aman Verma",
    details: "Backend Developer",
  },

  {
    pic: "https://i.pravatar.cc/150?img=4",
    name: "Neha Singh",
    details: "Full Stack Developer",
  },

  {
    pic: "https://i.pravatar.cc/150?img=5",
    name: "Karan Mehta",
    details: "React Developer",
  },
];

const cardsContainer = document.getElementById("cardsContainer");
const searchInput = document.getElementById("searchInput");

// FUNCTION TO SHOW USERS
function displayUsers(userArray) {
  cardsContainer.innerHTML = "";

  userArray.forEach((user) => {
    const card = document.createElement("div");

    card.classList.add("card");

    card.innerHTML = `
            <img src="${user.pic}" alt="${user.name}">
            <h2>${user.name}</h2>
            <p>${user.details}</p>
          `;

    cardsContainer.appendChild(card);
  });
}

// SHOW ALL USERS FIRST
displayUsers(users);

// SEARCH FUNCTION
searchInput.addEventListener("keyup", function () {
  const searchValue = searchInput.value.toLowerCase();

  const filteredUsers = users.filter((user) => {
    return user.name.toLowerCase().includes(searchValue);
  });

  displayUsers(filteredUsers);
});
