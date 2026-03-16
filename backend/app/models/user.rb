class User < ApplicationRecord
  has_secure_password

  enum role: {
    admin: 0,
    coach: 1,
    player: 2,
    nutritionist: 3,
    medical_staff: 4
  }

  has_one :player_profile, class_name: "Player", dependent: :destroy
  has_many :coached_teams, class_name: "Team", foreign_key: :coach_id, inverse_of: :coach, dependent: :nullify
  has_many :assessments_authored, class_name: "PhysicalAssessment", foreign_key: :assessed_by_id,
                                  inverse_of: :assessed_by, dependent: :nullify
  has_many :nutrition_plans_authored, class_name: "NutritionPlan", foreign_key: :created_by_id,
                                      inverse_of: :created_by, dependent: :nullify
  has_many :training_sessions_authored, class_name: "TrainingSession", foreign_key: :created_by_id,
                                        inverse_of: :created_by, dependent: :nullify
  has_many :injuries_recorded, class_name: "InjuryRecord", foreign_key: :recorded_by_id,
                               inverse_of: :recorded_by, dependent: :nullify

  scope :active, -> { where(active: true) }
  scope :ordered, -> { order(:last_name, :first_name) }

  validates :email, presence: true, uniqueness: true, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :first_name, :last_name, presence: true
  validates :phone, length: { maximum: 30 }, allow_blank: true

  before_validation :normalize_email

  def full_name
    [first_name, last_name].compact.join(" ").strip
  end

  private

  def normalize_email
    self.email = email.to_s.strip.downcase
  end
end
