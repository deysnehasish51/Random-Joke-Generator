function getData() {
    fetch("https://official-joke-api.appspot.com/random_joke")
        .then((res) => res.json())
        .then((data) => {
            document.getElementById("quote").textContent =
                data.setup + " — " + data.punchline;
        })
        .catch((err) => console.log(err));
}

getData();
setInterval(getData, 10000);
