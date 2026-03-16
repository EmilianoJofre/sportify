class TrainingSession < ApplicationRecord
  belongs_to :team
  belongs_to :created_by, class_name: "User"

  has_many :training_attendances, dependent: :destroy
  has_many :players, through: :training_attendances

  enum session_type: {
    technical: 0,
    tactical: 1,
    physical: 2,
    recovery: 3
  }

  enum intensity: {
    low: 0,
    medium: 1,
    high: 2
  }

  scope :recent_first, -> { order(session_date: :desc) }

  validates :session_date, :duration_minutes, :session_type, :intensity, presence: true
  validates :duration_minutes, numericality: { greater_than: 0 }
end
