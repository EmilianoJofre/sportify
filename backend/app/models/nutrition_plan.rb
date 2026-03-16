class NutritionPlan < ApplicationRecord
  belongs_to :player
  belongs_to :created_by, class_name: "User"

  scope :active, -> { where(active: true) }
  scope :recent_first, -> { order(start_date: :desc) }

  validates :start_date, :end_date, presence: true
  validates :daily_calories, numericality: { greater_than: 0 }, allow_nil: true
  validates :daily_protein_g, :daily_carbs_g, :daily_fats_g,
            numericality: { greater_than_or_equal_to: 0 }, allow_nil: true
  validate :end_date_after_start_date

  private

  def end_date_after_start_date
    return if start_date.blank? || end_date.blank?
    return if end_date >= start_date

    errors.add(:end_date, "must be on or after the start date")
  end
end
