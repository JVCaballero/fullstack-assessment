class PokemonsController < ApplicationController
  def index
    pokemons = Pokemon.includes(:element, :abilities)
    render json: pokemons.as_json(
      only: [:id, :name, :hp, :image_url],
      include: {
        element:   { only: [:id, :name, :color] },
        abilities: { only: [:id, :name, :description, :power] }
      }
    )
  end
end
