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

ActiveRecord::Schema[7.1].define(version: 2026_03_16_072100) do
  # These are extensions that must be enabled in order to support this database
  enable_extension "plpgsql"

  create_table "active_storage_attachments", force: :cascade do |t|
    t.string "name", null: false
    t.string "record_type", null: false
    t.bigint "record_id", null: false
    t.bigint "blob_id", null: false
    t.datetime "created_at", null: false
    t.index ["blob_id"], name: "index_active_storage_attachments_on_blob_id"
    t.index ["record_type", "record_id", "name", "blob_id"], name: "index_active_storage_attachments_uniqueness", unique: true
  end

  create_table "active_storage_blobs", force: :cascade do |t|
    t.string "key", null: false
    t.string "filename", null: false
    t.string "content_type"
    t.text "metadata"
    t.string "service_name", null: false
    t.bigint "byte_size", null: false
    t.string "checksum"
    t.datetime "created_at", null: false
    t.index ["key"], name: "index_active_storage_blobs_on_key", unique: true
  end

  create_table "active_storage_variant_records", force: :cascade do |t|
    t.bigint "blob_id", null: false
    t.string "variation_digest", null: false
    t.index ["blob_id", "variation_digest"], name: "index_active_storage_variant_records_uniqueness", unique: true
  end

  create_table "injury_records", force: :cascade do |t|
    t.bigint "player_id", null: false
    t.date "injury_date", null: false
    t.string "injury_type", null: false
    t.string "affected_area", null: false
    t.integer "severity", default: 0, null: false
    t.date "expected_recovery_date"
    t.date "actual_recovery_date"
    t.text "treatment_plan"
    t.integer "status", default: 0, null: false
    t.bigint "recorded_by_id", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["player_id"], name: "index_injury_records_on_player_id"
    t.index ["recorded_by_id"], name: "index_injury_records_on_recorded_by_id"
    t.index ["status"], name: "index_injury_records_on_status"
  end

  create_table "match_performances", force: :cascade do |t|
    t.bigint "match_id", null: false
    t.bigint "player_id", null: false
    t.integer "minutes_played", default: 0
    t.integer "goals", default: 0
    t.integer "assists", default: 0
    t.integer "yellow_cards", default: 0
    t.integer "red_cards", default: 0
    t.decimal "rating", precision: 3, scale: 1
    t.text "notes"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["match_id", "player_id"], name: "index_match_performances_on_match_id_and_player_id", unique: true
    t.index ["match_id"], name: "index_match_performances_on_match_id"
    t.index ["player_id"], name: "index_match_performances_on_player_id"
  end

  create_table "matches", force: :cascade do |t|
    t.bigint "team_id", null: false
    t.string "opponent_name", null: false
    t.datetime "match_date", null: false
    t.string "location", null: false
    t.integer "match_type", default: 1, null: false
    t.integer "home_score"
    t.integer "away_score"
    t.boolean "is_home", default: true, null: false
    t.integer "status", default: 0, null: false
    t.text "notes"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["match_date"], name: "index_matches_on_match_date"
    t.index ["match_type"], name: "index_matches_on_match_type"
    t.index ["status"], name: "index_matches_on_status"
    t.index ["team_id"], name: "index_matches_on_team_id"
  end

  create_table "nutrition_plans", force: :cascade do |t|
    t.bigint "player_id", null: false
    t.bigint "created_by_id", null: false
    t.date "start_date", null: false
    t.date "end_date", null: false
    t.integer "daily_calories"
    t.decimal "daily_protein_g", precision: 6, scale: 2
    t.decimal "daily_carbs_g", precision: 6, scale: 2
    t.decimal "daily_fats_g", precision: 6, scale: 2
    t.jsonb "meal_plan", default: {}, null: false
    t.text "restrictions"
    t.text "notes"
    t.boolean "active", default: false, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["active"], name: "index_nutrition_plans_on_active"
    t.index ["created_by_id"], name: "index_nutrition_plans_on_created_by_id"
    t.index ["player_id"], name: "index_nutrition_plans_on_player_id"
  end

  create_table "physical_assessments", force: :cascade do |t|
    t.bigint "player_id", null: false
    t.bigint "assessed_by_id", null: false
    t.date "assessment_date", null: false
    t.decimal "weight", precision: 5, scale: 2
    t.decimal "body_fat_percentage", precision: 5, scale: 2
    t.decimal "muscle_mass_percentage", precision: 5, scale: 2
    t.decimal "vo2_max", precision: 5, scale: 2
    t.decimal "speed_test", precision: 5, scale: 2
    t.decimal "vertical_jump", precision: 5, scale: 2
    t.decimal "flexibility_score", precision: 5, scale: 2
    t.text "notes"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["assessed_by_id"], name: "index_physical_assessments_on_assessed_by_id"
    t.index ["assessment_date"], name: "index_physical_assessments_on_assessment_date"
    t.index ["player_id"], name: "index_physical_assessments_on_player_id"
  end

  create_table "players", force: :cascade do |t|
    t.bigint "user_id", null: false
    t.integer "jersey_number"
    t.string "position"
    t.date "date_of_birth"
    t.decimal "height", precision: 5, scale: 2
    t.decimal "weight", precision: 5, scale: 2
    t.string "blood_type"
    t.string "emergency_contact_name"
    t.string "emergency_contact_phone"
    t.date "contract_start_date"
    t.date "contract_end_date"
    t.string "photo_url"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["user_id"], name: "index_players_on_user_id", unique: true
  end

  create_table "team_players", force: :cascade do |t|
    t.bigint "team_id", null: false
    t.bigint "player_id", null: false
    t.date "joined_at", null: false
    t.date "left_at"
    t.boolean "is_active", default: true, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["is_active"], name: "index_team_players_on_is_active"
    t.index ["player_id"], name: "index_team_players_on_player_id"
    t.index ["team_id", "player_id", "joined_at"], name: "index_team_players_on_team_id_and_player_id_and_joined_at", unique: true
    t.index ["team_id"], name: "index_team_players_on_team_id"
  end

  create_table "teams", force: :cascade do |t|
    t.string "name", null: false
    t.string "category", null: false
    t.string "season", null: false
    t.bigint "coach_id"
    t.boolean "active", default: true, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["active"], name: "index_teams_on_active"
    t.index ["coach_id"], name: "index_teams_on_coach_id"
    t.index ["season"], name: "index_teams_on_season"
  end

  create_table "training_attendances", force: :cascade do |t|
    t.bigint "training_session_id", null: false
    t.bigint "player_id", null: false
    t.boolean "attended", default: true, null: false
    t.decimal "performance_rating", precision: 3, scale: 1
    t.text "notes"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["player_id"], name: "index_training_attendances_on_player_id"
    t.index ["training_session_id", "player_id"], name: "index_training_attendance_uniqueness", unique: true
    t.index ["training_session_id"], name: "index_training_attendances_on_training_session_id"
  end

  create_table "training_sessions", force: :cascade do |t|
    t.bigint "team_id", null: false
    t.datetime "session_date", null: false
    t.integer "duration_minutes", null: false
    t.integer "session_type", default: 0, null: false
    t.integer "intensity", default: 1, null: false
    t.text "description"
    t.bigint "created_by_id", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["created_by_id"], name: "index_training_sessions_on_created_by_id"
    t.index ["session_date"], name: "index_training_sessions_on_session_date"
    t.index ["team_id"], name: "index_training_sessions_on_team_id"
  end

  create_table "users", force: :cascade do |t|
    t.string "email", null: false
    t.string "password_digest", null: false
    t.integer "role", default: 2, null: false
    t.string "first_name", null: false
    t.string "last_name", null: false
    t.string "phone"
    t.boolean "active", default: true, null: false
    t.string "refresh_token_jti"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["active"], name: "index_users_on_active"
    t.index ["email"], name: "index_users_on_email", unique: true
    t.index ["role"], name: "index_users_on_role"
  end

  add_foreign_key "active_storage_attachments", "active_storage_blobs", column: "blob_id"
  add_foreign_key "active_storage_variant_records", "active_storage_blobs", column: "blob_id"
  add_foreign_key "injury_records", "players"
  add_foreign_key "injury_records", "users", column: "recorded_by_id"
  add_foreign_key "match_performances", "matches"
  add_foreign_key "match_performances", "players"
  add_foreign_key "matches", "teams"
  add_foreign_key "nutrition_plans", "players"
  add_foreign_key "nutrition_plans", "users", column: "created_by_id"
  add_foreign_key "physical_assessments", "players"
  add_foreign_key "physical_assessments", "users", column: "assessed_by_id"
  add_foreign_key "players", "users"
  add_foreign_key "team_players", "players"
  add_foreign_key "team_players", "teams"
  add_foreign_key "teams", "users", column: "coach_id"
  add_foreign_key "training_attendances", "players"
  add_foreign_key "training_attendances", "training_sessions"
  add_foreign_key "training_sessions", "teams"
  add_foreign_key "training_sessions", "users", column: "created_by_id"
end
