const fetchBtn = document.getElementById("fetchBtn");
const output = document.getElementById("data-displayed");
const xhrBtn = document.getElementById("xhrBtn");
const form = document.getElementById("data-form");

fetchBtn.addEventListener("click", function () {
    fetch("https://jsonplaceholder.typicode.com/posts/1")
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to fetch data");
            }
            return response.json();
        })
        .then(data => {
            console.log(data);
            displayData(data);
        })
        .catch(error => {
            output.textContent = "Error fetching data: " + error;
        });
});

xhrBtn.addEventListener("click", function () {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", "https://jsonplaceholder.typicode.com/posts/2", true);

    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4) {
            if (xhr.status === 200) {
                const data = JSON.parse(xhr.responseText);
                console.log(data);
                displayData(data); 
            } else {
                output.textContent = "Error fetching data";
            }
        }
    };
    xhr.send();
});
function displayData(data) {
    console.log("Title:", data.title);
    console.log("Body:", data.body);
}

form.addEventListener("submit", function(e) {
    e.preventDefault();
    const title = document.getElementById("title").value;
    const body = document.getElementById("body").value;
    const postId = document.getElementById("postId").value;
    const method = document.getElementById("method").value;

    if (method === "GET") {
        fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
            .then(response => {
            if (!response.ok) {
                throw new Error("Failed to fetch data");
            }
            return response.json();
        })
            .then(data => {
                displayData(data)
            })
            .catch(error => {
                output.textContent = "Error fetching data: " + error
            });
    } else {
        output.innerHTML = `<p>You submitted the form with method: ${method}</p>
                            <p>Title: ${title}</p>
                            <p>Body: ${body}</p>`;
    }
});
