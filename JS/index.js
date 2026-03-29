let nome = "Luis Paulo";
alert("Bem-vindo, " + nome + "!");

function selectProfile(name, imageSrc) {
    localStorage.setItem('perfilAtivoNome', name);
    localStorage.setItem('perfilAtivoImagem', imageSrc);
    // Then navigate to the catalog page
    window.location.href = 'netflix-plataform-main/catalogo/catalogo.html';
}