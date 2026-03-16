class MatchPerformance < ApplicationRecord
  belongs_to :match
  belongs_to :player

  validates :minutes_played, :goals, :assists, :yellow_cards, :red_cards,
            numericality: { greater_than_or_equal_to: 0 }, allow_nil: true
  validates :rating, numericality: { greater_than_or_equal_to: 1, less_than_or_equal_to: 10 }, allow_nil: true
  validates :player_id, uniqueness: { scope: :match_id }
end
