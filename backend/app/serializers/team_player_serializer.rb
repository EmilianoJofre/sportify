class TeamPlayerSerializer < ApplicationSerializer
  attributes :id, :joined_at, :left_at, :is_active

  belongs_to :team, serializer: TeamSummarySerializer
  belongs_to :player, serializer: PlayerSummarySerializer
end
