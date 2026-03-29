document.getElementById('form1').addEventListener('submit', function(event) {
    event.preventDefault();

    const character = {
        name: document.getElementById('char-name').value,
        alias: document.getElementById('alias').value,
        secretIdentity: document.getElementById('secret-id').value,
        hometown: document.getElementById('hometown').value,
        origin: document.getElementById('origin').value,
        powerLevel: document.getElementById('power').value,
        age: document.querySelector('input[type="number"]').value,
        awakeningDate: document.querySelector('input[type="date"]').value,
        email: document.getElementById('email').value,
        backstory: document.getElementById('story').value
    };

    const selectedArchetype = document.querySelector('input[name="archetype"]:checked');
    character.archetype = selectedArchetype ? selectedArchetype.nextElementSibling.innerText : "Nezvoleno";

    const selectedAbility = document.querySelector('input[name="ability"]:checked');
    character.ability = selectedAbility ? selectedAbility.nextElementSibling.innerText : "Nezvoleno";

    console.log("Postava vytvořena:", character);
    
    alert(`Postava ${character.name} (alias ${character.alias}) byla úspěšně vytvořena!\n\nÚroveň: ${character.powerLevel}\nSchopnost: ${character.ability}`);
});