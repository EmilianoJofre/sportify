class CreateCoreSchema < ActiveRecord::Migration[7.1]
  def change
    create_table :users do |t|
      t.string :email, null: false
      t.string :password_digest, null: false
      t.integer :role, null: false, default: 2
      t.string :first_name, null: false
      t.string :last_name, null: false
      t.string :phone
      t.boolean :active, null: false, default: true
      t.string :refresh_token_jti
      t.timestamps
    end
    add_index :users, :email, unique: true
    add_index :users, :role
    add_index :users, :active

    create_table :players do |t|
      t.references :user, null: false, foreign_key: true, index: { unique: true }
      t.integer :jersey_number
      t.string :position
      t.date :date_of_birth
      t.decimal :height, precision: 5, scale: 2
      t.decimal :weight, precision: 5, scale: 2
      t.string :blood_type
      t.string :emergency_contact_name
      t.string :emergency_contact_phone
      t.date :contract_start_date
      t.date :contract_end_date
      t.string :photo_url
      t.timestamps
    end

    create_table :teams do |t|
      t.string :name, null: false
      t.string :category, null: false
      t.string :season, null: false
      t.references :coach, foreign_key: { to_table: :users }
      t.boolean :active, null: false, default: true
      t.timestamps
    end
    add_index :teams, :season
    add_index :teams, :active

    create_table :team_players do |t|
      t.references :team, null: false, foreign_key: true
      t.references :player, null: false, foreign_key: true
      t.date :joined_at, null: false
      t.date :left_at
      t.boolean :is_active, null: false, default: true
      t.timestamps
    end
    add_index :team_players, %i[team_id player_id joined_at], unique: true
    add_index :team_players, :is_active

    create_table :matches do |t|
      t.references :team, null: false, foreign_key: true
      t.string :opponent_name, null: false
      t.datetime :match_date, null: false
      t.string :location, null: false
      t.integer :match_type, null: false, default: 1
      t.integer :home_score
      t.integer :away_score
      t.boolean :is_home, null: false, default: true
      t.integer :status, null: false, default: 0
      t.text :notes
      t.timestamps
    end
    add_index :matches, :match_date
    add_index :matches, :status
    add_index :matches, :match_type

    create_table :match_performances do |t|
      t.references :match, null: false, foreign_key: true
      t.references :player, null: false, foreign_key: true
      t.integer :minutes_played, default: 0
      t.integer :goals, default: 0
      t.integer :assists, default: 0
      t.integer :yellow_cards, default: 0
      t.integer :red_cards, default: 0
      t.decimal :rating, precision: 3, scale: 1
      t.text :notes
      t.timestamps
    end
    add_index :match_performances, %i[match_id player_id], unique: true

    create_table :physical_assessments do |t|
      t.references :player, null: false, foreign_key: true
      t.references :assessed_by, null: false, foreign_key: { to_table: :users }
      t.date :assessment_date, null: false
      t.decimal :weight, precision: 5, scale: 2
      t.decimal :body_fat_percentage, precision: 5, scale: 2
      t.decimal :muscle_mass_percentage, precision: 5, scale: 2
      t.decimal :vo2_max, precision: 5, scale: 2
      t.decimal :speed_test, precision: 5, scale: 2
      t.decimal :vertical_jump, precision: 5, scale: 2
      t.decimal :flexibility_score, precision: 5, scale: 2
      t.text :notes
      t.timestamps
    end
    add_index :physical_assessments, :assessment_date

    create_table :nutrition_plans do |t|
      t.references :player, null: false, foreign_key: true
      t.references :created_by, null: false, foreign_key: { to_table: :users }
      t.date :start_date, null: false
      t.date :end_date, null: false
      t.integer :daily_calories
      t.decimal :daily_protein_g, precision: 6, scale: 2
      t.decimal :daily_carbs_g, precision: 6, scale: 2
      t.decimal :daily_fats_g, precision: 6, scale: 2
      t.jsonb :meal_plan, null: false, default: {}
      t.text :restrictions
      t.text :notes
      t.boolean :active, null: false, default: false
      t.timestamps
    end
    add_index :nutrition_plans, :active

    create_table :training_sessions do |t|
      t.references :team, null: false, foreign_key: true
      t.datetime :session_date, null: false
      t.integer :duration_minutes, null: false
      t.integer :session_type, null: false, default: 0
      t.integer :intensity, null: false, default: 1
      t.text :description
      t.references :created_by, null: false, foreign_key: { to_table: :users }
      t.timestamps
    end
    add_index :training_sessions, :session_date

    create_table :training_attendances do |t|
      t.references :training_session, null: false, foreign_key: true
      t.references :player, null: false, foreign_key: true
      t.boolean :attended, null: false, default: true
      t.decimal :performance_rating, precision: 3, scale: 1
      t.text :notes
      t.timestamps
    end
    add_index :training_attendances, %i[training_session_id player_id], unique: true, name: "index_training_attendance_uniqueness"

    create_table :injury_records do |t|
      t.references :player, null: false, foreign_key: true
      t.date :injury_date, null: false
      t.string :injury_type, null: false
      t.string :affected_area, null: false
      t.integer :severity, null: false, default: 0
      t.date :expected_recovery_date
      t.date :actual_recovery_date
      t.text :treatment_plan
      t.integer :status, null: false, default: 0
      t.references :recorded_by, null: false, foreign_key: { to_table: :users }
      t.timestamps
    end
    add_index :injury_records, :status
  end
end
