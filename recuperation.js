let input_email = document.querySelector("#email");
let input_mdp = document.querySelector("#nouveau-mdp");
let input_confirmation = document.querySelector("#confirmation");
let form_email = document.querySelector("#form-email");
let form_mdp = document.querySelector("#form-nouveau-mdp");
let msg = document.querySelector("#message");

form_email.addEventListener("submit", function(event) {
    event.preventDefault();
    let email=input_email.value;
    if(email==""){
        msg.innerHTML="<span style='color:red>Veuillez remplir le champs!</span>";
        return;
    }
    if(email == client.email) {
        //Parce qu'on veut passer du premier formulaire au deuxième
        form_email.style.display = "none";
        form_mdp.style.display = "block";
    }
    else {
        msg.innerHTML = "<span style='color:red'>Email <b>introuvable</b></span>";
    }
});
form_mdp.addEventListener("submit", function(event) {
    event.preventDefault();
    let mdp=input_mdp.value;
    let confirmation=input_confirmation.value;
    if(mdp==""){
        msg.innerHTML="<span style='color:red>Veuillez remplir le champs!</span>";
        return;
    }
    if(mdp != confirmation) {
        msg.innerHTML = "Les mots de passe ne sont pas identiques !";
        return;
    }
    if(mdp.length < 6) {
        msg.innerHTML = "Minimum 6 caractères !";
        return;
    }
    client.mdp = mdp;
    msg.innerHTML = "<span style='color:green'> Mot de passe modifier avec <b>succée!</b></span>";
});