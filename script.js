document.getElementById("form").addEventListener("submit", async function(e){
    e.preventDefault();

    let name = document.getElementById("name").value;
    let event = document.getElementById("event").value;

    let response = await fetch("http://localhost:3000/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name: name, event: event })
    });

    let data = await response.json();

    document.getElementById("msg").innerText = data.message;
});