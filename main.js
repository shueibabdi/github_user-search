let username = document.querySelector("#username");
let form = document.querySelector("#submitform");
let result = document.querySelector("#result");

async function fetchData(usernameValue){
    try {
        let url = `https://api.github.com/users/${usernameValue}`;
        let response = await fetch(url);

        if (!response.ok) {
            throw new Error("User not found");
        }

        let data = await response.json();

        result.innerHTML = `
            <img src="${data.avatar_url}" alt="Profile Image">
            <h2>${data.name || data.login}</h2>
            <p>${data.bio || "No bio available."}</p>
            <div class="followers-following">
                <div>
                    <span>${data.followers}</span>
                    Followers
                </div>
                <div>
                    <span>${data.following}</span>
                    Following
                </div>
                <div>
                    <span>${data.public_repos}</span>
                    Repositories
                </div>
            </div>
        `;

        result.style.display = "flex"; // show the card
    } catch (error) {
        result.innerHTML = `<p style="color:red;">${error.message}</p>`;
        result.style.display = "block";
    }
}

form.addEventListener("submit", function(e){
    e.preventDefault();
    if(username.value.trim() !== ""){
        fetchData(username.value.trim());
    }
});
