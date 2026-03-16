class PhysicalAssessment < ApplicationRecord
  belongs_to :player
  belongs_to :assessed_by, class_name: "User"

  scope :recent_first, -> { order(assessment_date: :desc) }

  validates :assessment_date, presence: true
  validates :weight, :body_fat_percentage, :muscle_mass_percentage, :vo2_max,
            :speed_test, :vertical_jump, :flexibility_score,
            numericality: { greater_than_or_equal_to: 0 }, allow_nil: true
end
