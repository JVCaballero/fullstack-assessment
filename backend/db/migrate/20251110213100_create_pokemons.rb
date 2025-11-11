class CreatePokemons < ActiveRecord::Migration[7.1]
  def change
    create_table :pokemons do |t|
      t.string  :name, null: false
      t.integer :hp
      t.string  :image_url
      t.references :element, null: false, foreign_key: true

      t.timestamps
    end
    add_index :pokemons, :name, unique: true
  end
end
