class TeamPlayer < ApplicationRecord
  belongs_to :team
  belongs_to :player

  scope :active, -> { where(is_active: true) }

  validates :joined_at, presence: true
  validate :left_at_after_joined_at
  validate :unique_active_assignment

  before_validation :sync_active_status

  private

  def left_at_after_joined_at
    return if left_at.blank? || joined_at.blank?
    return if left_at >= joined_at

    errors.add(:left_at, "must be after the join date")
  end

  def unique_active_assignment
    return unless is_active?

    scope = self.class.where(team_id: team_id, player_id: player_id, is_active: true)
    scope = scope.where.not(id: id) if persisted?
    errors.add(:base, "Player is already active in this team") if scope.exists?
  end

  def sync_active_status
    self.is_active = left_at.blank? if will_save_change_to_left_at? || is_active.nil?
  end
end
