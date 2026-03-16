class UserSummarySerializer < ApplicationSerializer
  attributes :id, :email, :role, :first_name, :last_name, :full_name, :active
end
