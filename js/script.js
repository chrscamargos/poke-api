const pokemon_image = document.getElementById("pokemon_image")
const pokemon_number = document.getElementById("pokemon_number")
const pokemon_name = document.getElementById("pokemon_name")
const btn_search = document.getElementById("btn-search")
const input_search = document.getElementById("input_search")
const btn_prev = document.getElementById("btn-prev")
const btn_next = document.getElementById("btn-next")

let pokemonID

const searchPokemon = (pokemon) => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`)
        .then((res) => res.json())
        .then((data) => {
            console.log(data)
            pokemon_image.src = data.sprites.versions["generation-vii"]["ultra-sun-ultra-moon"].front_shiny // <- caminho da api
            pokemon_name.innerText = data.name
            pokemon_number.innerText = data.id
            pokemonID = data.id
            console.log(pokemonID);
        })
        .catch((err) => {
            pokemon_name.innerText = "Não encontrado"
            pokemon_number.innerText = "???"
            pokemon_image.src = ""
        })
}
searchPokemon(1)

btn_search.addEventListener("click", (e) => {
    e.preventDefault() // <- não permite que a página atualize
    searchPokemon(input_search.value)
})

btn_prev.addEventListener("click", () => {
    if (pokemonID >= 1) {
        pokemonID--
        searchPokemon(pokemonID)
    }
})

btn_next.addEventListener("click", () => {
    pokemonID++
    searchPokemon(pokemonID)
})
