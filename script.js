fetch("https://api.github.com/users/idkidocode/repos")
    .then(res => res.json())
    .then(repos => {
        const container = document.getElementById("projects");
        repos.filter(repo => !repo.fork).forEach(repo => {
            const card = document.createElement("div");
            card.className = "project-card";
            card.innerHTML = `
                <h3>${repo.name}</h3>
                <p>${repo.description || "No description"}</p>
                <div class="project-card-footer">
                    <span>⭐ ${repo.stargazers_count}</span>
                    <a href="${repo.html_url}" target="_blank">View on GitHub →</a>
                </div>
            `;
            container.appendChild(card);
        });
    });

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

function contactClicked()
{
    document.location.href = "mailto:lucasengert@outlook.com"
}