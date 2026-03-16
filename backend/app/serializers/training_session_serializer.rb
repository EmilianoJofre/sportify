class TrainingSessionSerializer < ApplicationSerializer
  attributes :id, :session_date, :duration_minutes, :session_type, :intensity, :description

  belongs_to :team, serializer: TeamSummarySerializer
  belongs_to :created_by, serializer: UserSummarySerializer
end
