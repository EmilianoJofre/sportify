class Team < ApplicationRecord
  belongs_to :coach, class_name: "User", optional: true

  has_many :team_players, dependent: :destroy
  has_many :players, through: :team_players
  has_many :matches, dependent: :destroy
  has_many :training_sessions, dependent: :destroy

  scope :active, -> { where(active: true) }
  scope :ordered, -> { order(:season, :category, :name) }

  validates :name, :category, :season, presence: true
end
