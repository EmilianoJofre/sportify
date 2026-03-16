class Match < ApplicationRecord
  belongs_to :team

  has_many :match_performances, dependent: :destroy
  has_many :players, through: :match_performances

  enum match_type: {
    friendly: 0,
    league: 1,
    cup: 2,
    playoff: 3
  }

  enum status: {
    scheduled: 0,
    in_progress: 1,
    finished: 2,
    cancelled: 3
  }

  scope :recent_first, -> { order(match_date: :desc) }
  scope :upcoming_first, -> { order(match_date: :asc) }

  validates :opponent_name, :match_date, :location, :match_type, :status, presence: true

  def team_score
    is_home? ? home_score : away_score
  end

  def opponent_score
    is_home? ? away_score : home_score
  end

  def result
    return "pending" unless finished?
    return "win" if team_score.to_i > opponent_score.to_i
    return "loss" if team_score.to_i < opponent_score.to_i

    "draw"
  end
end
