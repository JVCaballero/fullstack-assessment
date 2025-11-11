class CreateAbilities < ActiveRecord::Migration[7.1]
  def change
    create_table :abilities do |t|
      t.string  :name, null: false
      t.text    :description
      t.integer :power
      t.references :pokemon, null: false, foreign_key: true

      t.timestamps
    end
    add_index :abilities, [:name, :pokemon_id], unique: true
  end
end
