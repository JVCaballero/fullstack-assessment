Rails.application.routes.draw do
  resources :pokemons
  resources :elements
  resources :abilities

  root "pokemons#index"
end
