let input_nom = document.querySelector("#nom");
let input_prenom=document.querySelector("#prenom");
let input_email = document.querySelector("#email");
let input_naissance=document.querySelector("#date-naissance");
let input_telephone=document.querySelector("#telephone");
let input_mdp = document.querySelector("#mdp");
let input_confirmation = document.querySelector("#confirmation");
let button_creation=document.querySelector(".btn-principal");
let msg=document.querySelector("#message");
// Empêche le rechargement automatique
button_creation.addEventListener("click", function(event) {
    event.preventDefault();
    creation();
});
function creation(){
    let nom=input_nom.value;
    let prenom=input_prenom.value;
    let email=input_email.value;
    let naissance=input_naissance.value;
    let telephone=input_telephone.value;
    let mdp=input_mdp.value;
    let confirmation=input_confirmation.value;
    if(nom=="" || prenom=="" || email=="" || naissance=="" || telephone=="" || mdp == "" || confirmation == ""){
        msg.innerHTML="<span style='color:red'>Veuillez remplir tous les champs!</span>";
        return;
    }
    if(email==client.email){
        msg.innerHTML="<span style='color:red'>Cet email est déja utulisé!</span>";
        return;
    }
    //length definit la taille du mot de passe
    if(mdp.length<6){
        msg.innerHTML="<span style='color:red'>Le mot de passe doit au moins contenir 6 <b>Caractère</b></span>";
        return;
    }
    if(mdp!=confirmation){
        msg.innerHTML="<span style='color:red'>Les mots de passe ne sont pas identiques!...</span>";
        return;
    }
let compte={
    nom:nom,
    prenom:prenom,
    email:email,
    naissance:naissance,
    telephone:telephone,
    mdp:mdp
};
console.log(compte);
msg.innerHTML="<span style='color:green'>Compte crée avec succée!!</span>";
//retoure a la page index.html dans 1 sec
setTimeout(function(){
        window.location.href = "index.html";
    }, 1000);
}