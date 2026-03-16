class InjuryRecord < ApplicationRecord
  belongs_to :player
  belongs_to :recorded_by, class_name: "User"

  enum severity: {
    minor: 0,
    moderate: 1,
    severe: 2
  }

  enum status: {
    active: 0,
    recovering: 1,
    recovered: 2
  }

  scope :recent_first, -> { order(injury_date: :desc) }

  validates :injury_date, :injury_type, :affected_area, :severity, :status, presence: true
  validate :recovery_dates_are_consistent

  private

  def recovery_dates_are_consistent
    return if expected_recovery_date.blank? || injury_date.blank?
    errors.add(:expected_recovery_date, "must be on or after the injury date") if expected_recovery_date < injury_date

    return if actual_recovery_date.blank?
    return if actual_recovery_date >= injury_date

    errors.add(:actual_recovery_date, "must be on or after the injury date")
  end
end
