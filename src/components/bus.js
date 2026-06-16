function criarCardPonto(nome) {
    let div = document.getElementById("bus-stop-card");

    if (!div) {
        div = document.createElement("div");
        div.id = "bus-stop-card";

        document.body.appendChild(div);
    }

    div.innerHTML = `
        <h3>🚌 Ponto próximo</h3>
        <p>${nome}</p>
        <p>Consultando horários...</p>
    `;
}

navigator.geolocation.getCurrentPosition(async ({ coords }) => {
    const { latitude, longitude } = coords;

    const query = `
    [out:json];
    node["highway"="bus_stop"](around:100,${latitude},${longitude});
    out;
    `;

    const response = await fetch(
        "https://overpass-api.de/api/interpreter",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: `data=${encodeURIComponent(query)}`
        }
    );

    const data = await response.json();

    console.log(data.elements);
});