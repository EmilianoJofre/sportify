# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).
#
# Example:
#
#   ["Action", "Comedy", "Drama", "Horror"].each do |genre_name|
#     MovieGenre.find_or_create_by!(name: genre_name)
#   end
season_for = lambda do |date|
  start_year = date.month >= 7 ? date.year : date.year - 1
  "#{start_year}-#{start_year + 1}"
end

current_season = season_for.call(Date.current)
season_start = Date.new(current_season.split("-").first.to_i, 7, 1)

POSITIONS = ["Delantero", "Mediocampista", "Defensa", "Portero"].freeze
MATCH_TYPES = Match.match_types.keys.freeze
INJURY_TYPES = ["Muscular", "Ligamento", "Fractura", "Sobrecarga", "Tendinitis"].freeze
AFFECTED_AREAS = ["Rodilla izquierda", "Rodilla derecha", "Tobillo derecho", "Tobillo izquierdo", "Isquiotibiales", "Gemelo"].freeze
OPPONENTS = [
  "Atlético Capital", "Racing del Norte", "Club Deportivo Costa", "Unión Central", "Deportivo Valle",
  "Sporting Metro", "Estrella Azul", "Ferroviarios FC", "Academia Sur", "Ciudad Deportiva"
].freeze
LOCATIONS = ["Estadio Principal", "Centro Deportivo Norte", "Complejo Sur", "Campo 2", "Estadio Municipal"].freeze

puts "Cleaning previous development data..."

[
  TeamPlayer, MatchPerformance, PhysicalAssessment, NutritionPlan, TrainingAttendance,
  InjuryRecord, TrainingSession, Match, Team, Player, User
].each(&:delete_all)

ActiveStorage::Attachment.delete_all
ActiveStorage::Blob.delete_all

admin = User.create!(
  email: "admin@metric.local",
  password: "Password123!",
  password_confirmation: "Password123!",
  role: :admin,
  first_name: "Metric",
  last_name: "Admin",
  phone: "+56 9 1000 1000",
  active: true
)

nutritionist = User.create!(
  email: "nutrition@metric.local",
  password: "Password123!",
  password_confirmation: "Password123!",
  role: :nutritionist,
  first_name: "Nadia",
  last_name: "Fuentes",
  phone: "+56 9 1000 2000",
  active: true
)

medical_staff = User.create!(
  email: "medical@metric.local",
  password: "Password123!",
  password_confirmation: "Password123!",
  role: :medical_staff,
  first_name: "Drago",
  last_name: "Ibarra",
  phone: "+56 9 1000 3000",
  active: true
)

team_blueprints = [
  { name: "METRIC Primera", category: "Primera División" },
  { name: "METRIC Reserva", category: "Reserva" },
  { name: "METRIC Sub-20", category: "Sub-20" }
]

teams = team_blueprints.map.with_index do |blueprint, index|
  coach = User.create!(
    email: "coach#{index + 1}@metric.local",
    password: "Password123!",
    password_confirmation: "Password123!",
    role: :coach,
    first_name: Faker::Name.first_name,
    last_name: Faker::Name.last_name,
    phone: Faker::PhoneNumber.cell_phone_in_e164,
    active: true
  )

  Team.create!(
    name: blueprint[:name],
    category: blueprint[:category],
    season: current_season,
    coach: coach,
    active: true
  )
end

players = 50.times.map do |index|
  user = User.create!(
    email: "player#{index + 1}@metric.local",
    password: "Password123!",
    password_confirmation: "Password123!",
    role: :player,
    first_name: Faker::Name.first_name,
    last_name: Faker::Name.last_name,
    phone: Faker::PhoneNumber.cell_phone_in_e164,
    active: true
  )

  player = Player.create!(
    user: user,
    jersey_number: ((index % 30) + 1),
    position: POSITIONS.sample,
    date_of_birth: Faker::Date.between(from: 34.years.ago, to: 17.years.ago),
    height: rand(168.0..196.0).round(1),
    weight: rand(63.0..92.0).round(1),
    blood_type: Player::BLOOD_TYPES.sample,
    emergency_contact_name: Faker::Name.name,
    emergency_contact_phone: Faker::PhoneNumber.cell_phone_in_e164,
    contract_start_date: season_start,
    contract_end_date: season_start.next_year + 11.months,
    photo_url: "https://api.dicebear.com/8.x/adventurer/svg?seed=player#{index + 1}"
  )

  team = teams[index % teams.size]
  TeamPlayer.create!(
    team: team,
    player: player,
    joined_at: season_start + rand(0..21).days,
    is_active: true
  )

  player
end

teams.each do |team|
  20.times do |index|
    match_time = (season_start + rand(0..250).days).in_time_zone.change(hour: [11, 14, 17, 20].sample)
    finished = match_time < Time.zone.now

    match = Match.create!(
      team: team,
      opponent_name: OPPONENTS.sample,
      match_date: match_time,
      location: LOCATIONS.sample,
      match_type: MATCH_TYPES.sample,
      home_score: finished ? rand(0..4) : nil,
      away_score: finished ? rand(0..4) : nil,
      is_home: [true, false].sample,
      status: finished ? :finished : :scheduled,
      notes: Faker::Lorem.sentence(word_count: 12)
    )

    next unless finished

    squad = team.players.sample(rand(11..16))
    squad.each do |player|
      MatchPerformance.create!(
        match: match,
        player: player,
        minutes_played: [45, 60, 72, 78, 90].sample,
        goals: rand(0..2),
        assists: rand(0..2),
        yellow_cards: rand(0..1),
        red_cards: rand < 0.04 ? 1 : 0,
        rating: rand(5.5..9.5).round(1),
        notes: Faker::Lorem.sentence(word_count: 8)
      )
    end
  end

  10.times do |index|
    session = TrainingSession.create!(
      team: team,
      session_date: (Date.current - rand(0..45).days).in_time_zone.change(hour: [8, 10, 17].sample),
      duration_minutes: [70, 80, 90, 105].sample,
      session_type: TrainingSession.session_types.keys.sample,
      intensity: TrainingSession.intensities.keys.sample,
      description: "Sesion ##{index + 1} enfocada en #{%w[presion definicion transiciones recuperacion].sample}.",
      created_by: team.coach
    )

    team.players.each do |player|
      TrainingAttendance.create!(
        training_session: session,
        player: player,
        attended: rand < 0.9,
        performance_rating: rand(6.0..9.5).round(1),
        notes: Faker::Lorem.sentence(word_count: 6)
      )
    end
  end
end

players.each do |player|
  assessment_month = season_start.beginning_of_month
  while assessment_month <= Date.current.beginning_of_month
    PhysicalAssessment.create!(
      player: player,
      assessed_by: medical_staff,
      assessment_date: assessment_month + rand(0..20).days,
      weight: (player.weight.to_f + rand(-2.0..2.0)).round(1),
      body_fat_percentage: rand(7.0..16.0).round(1),
      muscle_mass_percentage: rand(40.0..53.0).round(1),
      vo2_max: rand(45.0..62.0).round(1),
      speed_test: rand(3.8..5.2).round(2),
      vertical_jump: rand(38.0..69.0).round(1),
      flexibility_score: rand(6.0..10.0).round(1),
      notes: Faker::Lorem.sentence(word_count: 10)
    )

    assessment_month = assessment_month.next_month
  end

  NutritionPlan.create!(
    player: player,
    created_by: nutritionist,
    start_date: Date.current.beginning_of_month,
    end_date: Date.current.end_of_month,
    daily_calories: rand(2400..3400),
    daily_protein_g: rand(120.0..190.0).round(1),
    daily_carbs_g: rand(250.0..420.0).round(1),
    daily_fats_g: rand(55.0..95.0).round(1),
    meal_plan: {
      breakfast: ["Avena", "Fruta", "Huevos"],
      lunch: ["Arroz", "Pollo", "Ensalada"],
      snack: ["Yogurt", "Frutos secos"],
      dinner: ["Pescado", "Papas", "Verduras"]
    },
    restrictions: [nil, "Sin lactosa", "Evitar gluten", "Sin frutos secos"].sample,
    notes: Faker::Lorem.sentence(word_count: 14),
    active: true
  )

  next unless rand < 0.35

  rand(1..2).times do
    injury_date = Faker::Date.between(from: season_start, to: Date.current)
    expected_recovery_date = injury_date + rand(7..75).days
    recovered = rand < 0.7

    InjuryRecord.create!(
      player: player,
      injury_date: injury_date,
      injury_type: INJURY_TYPES.sample,
      affected_area: AFFECTED_AREAS.sample,
      severity: InjuryRecord.severities.keys.sample,
      expected_recovery_date: expected_recovery_date,
      actual_recovery_date: recovered ? expected_recovery_date + rand(-3..10).days : nil,
      treatment_plan: Faker::Lorem.paragraph(sentence_count: 2),
      status: recovered ? :recovered : %i[active recovering].sample,
      recorded_by: medical_staff
    )
  end
end

puts "Seed complete."
puts "Users: #{User.count}"
puts "Players: #{Player.count}"
puts "Teams: #{Team.count}"
puts "Matches: #{Match.count}"
puts "Assessments: #{PhysicalAssessment.count}"
puts "Nutrition plans: #{NutritionPlan.count}"
puts "Injury records: #{InjuryRecord.count}"
