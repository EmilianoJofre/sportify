FactoryBot.define do
  factory :player do
    association :user, role: :player
    jersey_number { 9 }
    position { "Delantero" }
    date_of_birth { 23.years.ago.to_date }
    height { 181.5 }
    weight { 77.3 }
  end
end
