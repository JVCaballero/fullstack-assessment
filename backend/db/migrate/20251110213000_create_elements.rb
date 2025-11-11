class CreateElements < ActiveRecord::Migration[7.1]
  def change
    create_table :elements do |t|
      t.string :name, null: false
      t.string :color

      t.timestamps
    end
    add_index :elements, :name, unique: true
  end
end
