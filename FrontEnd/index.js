var users = [ 
    {
        "name": "John Doe",
        "gender": "Male",
        "image": "john.png"
    },
    {
        "name": "Jane Smith",
        "gender": "Female",
        "image": "jane.png"
    }
];
var curid = 0;

function toggleuser() {
    curid = (curid + 1) % users.length;
    var userImage = document.querySelector(".card img");
    var userName = document.querySelector(".card h3");
    var userGender = document.querySelector(".card p"); 

    userImage.src = users[curid].image;
    userName.innerHTML = users[curid].name;
    userGender.innerHTML = users[curid].gender;
}

function randomuser() {
    fetch('https://randomuser.me/api/')
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        var userImage = document.querySelector(".card img");
        var userName = document.querySelector(".card h3");
        var userGender = document.querySelector(".card p");
        userImage.src = data.results[0].picture.large;
        userName.innerHTML = data.results[0].name.first + " " + data.results[0].name.last;
        userGender.innerHTML = data.results[0].gender;
    })
    .catch(function(error) {
        console.log('Error:', error);
    })
}
