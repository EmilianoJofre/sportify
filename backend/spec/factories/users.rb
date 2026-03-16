FactoryBot.define do
  factory :user do
    sequence(:email) { |n| "user#{n}@metric.local" }
    password { "Password123!" }
    password_confirmation { "Password123!" }
    role { :player }
    first_name { "Test" }
    last_name { "User" }
    phone { "+56912345678" }
    active { true }
  end
end
