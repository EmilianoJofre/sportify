class MatchPerformanceSerializer < ApplicationSerializer
  attributes :id, :minutes_played, :goals, :assists, :yellow_cards, :red_cards, :rating, :notes

  belongs_to :match, serializer: MatchSerializer
  belongs_to :player, serializer: PlayerSummarySerializer
end
