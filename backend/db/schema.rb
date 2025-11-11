# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[7.1].define(version: 2025_11_10_213200) do
  create_table "abilities", force: :cascade do |t|
    t.string "name", null: false
    t.text "description"
    t.integer "power"
    t.integer "pokemon_id", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["name", "pokemon_id"], name: "index_abilities_on_name_and_pokemon_id", unique: true
    t.index ["pokemon_id"], name: "index_abilities_on_pokemon_id"
  end

  create_table "elements", force: :cascade do |t|
    t.string "name", null: false
    t.string "color"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["name"], name: "index_elements_on_name", unique: true
  end

  create_table "pokemons", force: :cascade do |t|
    t.string "name", null: false
    t.integer "hp"
    t.string "image_url"
    t.integer "element_id", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["element_id"], name: "index_pokemons_on_element_id"
    t.index ["name"], name: "index_pokemons_on_name", unique: true
  end

  add_foreign_key "abilities", "pokemons"
  add_foreign_key "pokemons", "elements"
end
