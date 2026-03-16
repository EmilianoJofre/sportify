class MatchSerializer < ApplicationSerializer
  attributes :id, :opponent_name, :match_date, :location, :match_type, :home_score, :away_score, :is_home,
             :status, :notes, :team_score, :opponent_score, :result

  belongs_to :team, serializer: TeamSummarySerializer
end
