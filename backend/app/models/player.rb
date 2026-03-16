class Player < ApplicationRecord
  POSITIONS = ["Delantero", "Mediocampista", "Defensa", "Portero"].freeze
  BLOOD_TYPES = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].freeze

  belongs_to :user

  has_many :team_players, dependent: :destroy
  has_many :teams, through: :team_players
  has_many :match_performances, dependent: :destroy
  has_many :matches, through: :match_performances
  has_many :physical_assessments, dependent: :destroy
  has_many :nutrition_plans, dependent: :destroy
  has_many :training_attendances, dependent: :destroy
  has_many :training_sessions, through: :training_attendances
  has_many :injury_records, dependent: :destroy

  has_one_attached :photo
  has_many_attached :documents

  delegate :full_name, :email, :phone, to: :user

  validates :jersey_number, numericality: { greater_than: 0, less_than_or_equal_to: 99 }, allow_nil: true
  validates :position, inclusion: { in: POSITIONS }, allow_blank: true
  validates :blood_type, inclusion: { in: BLOOD_TYPES }, allow_blank: true

  scope :ordered, -> { joins(:user).merge(User.ordered) }

  def active_team
    team_players.active.order(joined_at: :desc).first&.team
  end

  def age
    return if date_of_birth.blank?

    today = Time.zone.today
    today.year - date_of_birth.year - ((today.month > date_of_birth.month || (today.month == date_of_birth.month && today.day >= date_of_birth.day)) ? 0 : 1)
  end

  def active_nutrition_plan
    nutrition_plans.active.order(start_date: :desc).first
  end
end
