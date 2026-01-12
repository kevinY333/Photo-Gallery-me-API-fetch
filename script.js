const container = document.getElementById('foto-container');

fetch('https://picsum.photos/v2/list?limit=8')
    .then(res => res.json())
    .then(data => {
        data.forEach(foto => {
            container.innerHTML += `
                <div class="col-md-3 col-6 mb-4">
                    <div class="card shadow-sm">
                        <img src="${foto.download_url}" class="card-img-top" style="height: 200px; object-fit: cover;">
                        <div class="card-body">
                            <p class="card-text small text-muted">Autor: ${foto.author}</p>
                        </div>
                    </div>
                </div>
            `;
        });
    });