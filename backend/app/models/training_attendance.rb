class TrainingAttendance < ApplicationRecord
  belongs_to :training_session
  belongs_to :player

  validates :performance_rating, numericality: { greater_than_or_equal_to: 1, less_than_or_equal_to: 10 }, allow_nil: true
  validates :player_id, uniqueness: { scope: :training_session_id }
end
